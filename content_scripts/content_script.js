const KEYS = {
  PROVIDER: 'Provider',
  MODEL: 'Model',
  API_KEY: 'ApiKey',
  BASE_URL: 'BaseUrl',
};

// Load config
async function getConfig() {
  const data = await browser.storage.local.get(Object.values(KEYS));
  return {
    provider: data[KEYS.PROVIDER] || 'deepseek',
    model: data[KEYS.MODEL] || 'deepseek-chat',
    apiKey: data[KEYS.API_KEY] || '',
    baseUrl: data[KEYS.BASE_URL] || '',
    systemPrompt: 'You are a professional translation assistant. Translate the following text into Chinese.'
  };
}

// Translate one text
async function translateText(text, config) {
  const defaultUrls = {
    openai: 'https://api.openai.com/v1',
    deepseek: 'https://api.deepseek.com/v1',
    ollama: 'http://localhost:11434/v1'
  };
  const baseUrl = config.baseUrl || defaultUrls[config.provider] || '';
  if (!baseUrl || !config.apiKey) throw new Error('Missing API configuration');

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.apiKey}`
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: 'system', content: config.systemPrompt },
        { role: 'user', content: text }
      ],
      temperature: 0.3
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API error ${response.status}: ${error.slice(0, 200)}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error('Unexpected API response format');
  return content.trim();
}

// Translate all eligible text nodes, one by one, replacing as we go
async function translateMainContent() {
  const config = await getConfig();
  if (!config.apiKey) {
    alert('Please configure API Key in extension settings first');
    return;
  }

  const selectors = ['article', 'main', '[role="main"]', '.content', '.post-content', '.article-content', 'body'];
  let main = null;
  for (const s of selectors) {
    main = document.querySelector(s);
    if (main) break;
  }
  if (!main) { alert('No translatable content found'); return; }

  const textNodes = [];
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      if (node.parentElement?.closest('.ai-translation-translated')) {
        return NodeFilter.FILTER_REJECT;
      }
      const text = node.textContent.trim();
      return (text.length > 20 && text.length < 1000)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    }
  });

  let node;
  while ((node = walker.nextNode())) textNodes.push(node);

  if (textNodes.length === 0) { alert('No translatable text found'); return; }

  let done = 0;

  for (const n of textNodes) {
    try {
      const translated = await translateText(n.textContent.trim(), config);

      const span = document.createElement('span');
      span.className = 'ai-translation-translated';
      span.textContent = translated;

      n.parentNode.insertBefore(span, n);
      n.parentNode.removeChild(n);

      done++;
    } catch (error) {
      console.error('Translation failed for node:', error);
      // Continue with next node instead of aborting the whole page
    }
  }

  alert(`Translation complete (${done}/${textNodes.length} paragraphs)`);
}

// Reset: reload page
function resetTranslations() {
  location.reload();
}

// Listen to popup messages
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'translate') {
    translateMainContent();
  } else if (request.action === 'reset') {
    resetTranslations();
  }
  return true;
});
