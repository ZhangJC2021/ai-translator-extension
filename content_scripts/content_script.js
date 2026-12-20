// 翻译状态标记
let isTranslating = false;

// 获取配置
async function getConfig() {
  const data = await chrome.storage.local.get([
    'aiTranslator_provider',
    'aiTranslator_model',
    'aiTranslator_apiKey',
    'aiTranslator_baseUrl',
    'aiTranslator_systemPrompt'
  ]);

  return {
    provider: data.aiTranslator_provider || 'openai',
    model: data.aiTranslator_model || 'gpt-4',
    apiKey: data.aiTranslator_apiKey,
    baseUrl: data.aiTranslator_baseUrl,
    systemPrompt: data.aiTranslator_systemPrompt || '你是一个专业的翻译助手，将以下文本翻译成中文。'
  };
}

// 调用 AI API 进行翻译
async function translateText(text, config) {
  let baseUrl = config.baseUrl;

  // 根据提供商设置默认 Base URL
  if (!baseUrl) {
    const defaultUrls = {
      openai: 'https://api.openai.com/v1',
      anthropic: 'https://api.anthropic.com/v1',
      google: 'https://generativelanguage.googleapis.com/v1beta',
      deepseek: 'https://api.deepseek.com/v1',
      ollama: 'http://localhost:11434/v1'
    };
    baseUrl = defaultUrls[config.provider] || '';
  }

  if (!baseUrl || !config.apiKey) {
    throw new Error('缺少 API 配置');
  }

  const headers = {
    'Content-Type': 'application/json'
  };

  // Anthropic 使用特殊的 header
  if (config.provider === 'anthropic') {
    headers['x-api-key'] = config.apiKey;
    headers['anthropic-version'] = '2023-06-01';
  } else {
    headers['Authorization'] = `Bearer ${config.apiKey}`;
  }

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: 'system', content: config.systemPrompt },
        { role: 'user', content: text }
      ],
      max_tokens: 2000,
      temperature: 0.3
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API 错误 ${response.status}: ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
}

// 创建翻译浮窗
function createTranslationWindow() {
  const win = document.createElement('div');
  win.id = 'ai-translation-window';
  win.innerHTML = `
    <div class="ai-translation-header">
      <span class="ai-translation-title">AI 翻译</span>
      <button class="ai-translation-close">×</button>
    </div>
    <div class="ai-translation-mode-bar">
      <button class="mode-btn active" data-mode="sidebyside">双语对照</button>
      <button class="mode-btn" data-mode="original">仅原文</button>
      <button class="mode-btn" data-mode="translated">仅译文</button>
    </div>
    <div class="ai-translation-content">
      <div class="ai-translation-original"></div>
      <div class="ai-translation-divider"></div>
      <div class="ai-translation-result"></div>
    </div>
    <div class="ai-translation-actions">
      <button class="ai-translation-copy">复制译文</button>
      <button class="ai-translation-translate">重新翻译</button>
    </div>
  `;

  document.body.appendChild(win);
  return win;
}

// 设置显示模式
function setDisplayMode(mode, win) {
  const originalEl = win.querySelector('.ai-translation-original');
  const resultEl = win.querySelector('.ai-translation-result');
  const divider = win.querySelector('.ai-translation-divider');

  // 移除所有按钮的 active 类
  win.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
  // 添加当前按钮的 active 类
  const activeBtn = win.querySelector(`.mode-btn[data-mode="${mode}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  switch (mode) {
    case 'sidebyside':
      originalEl.style.display = 'block';
      resultEl.style.display = 'block';
      divider.style.display = 'block';
      break;
    case 'original':
      originalEl.style.display = 'block';
      resultEl.style.display = 'none';
      divider.style.display = 'none';
      break;
    case 'translated':
      originalEl.style.display = 'none';
      resultEl.style.display = 'block';
      divider.style.display = 'none';
      break;
  }
}

// 显示翻译结果
function showTranslation(originalText, translatedText) {
  let win = document.getElementById('ai-translation-window');

  if (!win) {
    win = createTranslationWindow();
  }

  const originalEl = win.querySelector('.ai-translation-original');
  const resultEl = win.querySelector('.ai-translation-result');

  originalEl.innerHTML = `<strong>原文：</strong><br>${originalText}`;
  resultEl.innerHTML = `<strong>译文：</strong><br>${translatedText}`;

  // 默认显示双语对照
  setDisplayMode('sidebyside', win);

  win.style.display = 'block';
  isTranslating = true;

  // 绑定关闭按钮
  win.querySelector('.ai-translation-close').onclick = () => {
    win.style.display = 'none';
    isTranslating = false;
  };

  // 绑定模式切换按钮
  win.querySelectorAll('.mode-btn').forEach(btn => {
    btn.onclick = () => {
      const mode = btn.getAttribute('data-mode');
      setDisplayMode(mode, win);
    };
  });

  // 绑定复制按钮
  win.querySelector('.ai-translation-copy').onclick = () => {
    navigator.clipboard.writeText(translatedText);
    alert('已复制到剪贴板');
  };

  // 绑定重新翻译按钮
  win.querySelector('.ai-translation-translate').onclick = async () => {
    const config = await getConfig();
    resultEl.innerHTML = '<em>翻译中...</em>';

    try {
      const newTranslation = await translateText(originalText, config);
      resultEl.innerHTML = `<strong>译文：</strong><br>${newTranslation}`;
    } catch (error) {
      resultEl.innerHTML = `<em>翻译失败: ${error.message}</em>`;
    }
  };
}

// 获取选中的文本
function getSelectedText() {
  const selection = window.getSelection();
  return selection.toString().trim();
}

// 智能翻译整个页面（翻译主要内容）
async function translateMainContent() {
  const config = await getConfig();

  // 获取主要内容区域
  const contentSelectors = [
    'article',
    'main',
    '[role="main"]',
    '.content',
    '.post-content',
    '.article-content',
    'body'
  ];

  let mainElement = null;
  for (const selector of contentSelectors) {
    const el = document.querySelector(selector);
    if (el) {
      mainElement = el;
      break;
    }
  }

  if (!mainElement) {
    alert('未找到可翻译的内容');
    return;
  }

  // 收集所有文本节点
  const textNodes = [];
  const walker = document.createTreeWalker(
    mainElement,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: (node) => {
        const text = node.textContent.trim();
        if (text.length > 20 && text.length < 1000) {
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_REJECT;
      }
    }
  );

  let node;
  while (node = walker.nextNode()) {
    textNodes.push(node);
  }

  if (textNodes.length === 0) {
    alert('未找到可翻译的文本');
    return;
  }

  // 限制翻译数量，避免过长
  const maxNodes = Math.min(textNodes.length, 10);
  const nodesToTranslate = textNodes.slice(0, maxNodes);

  // 创建翻译浮窗
  let win = document.getElementById('ai-translation-window');
  if (!win) {
    win = createTranslationWindow();
  }
  win.style.display = 'block';

  const originalEl = win.querySelector('.ai-translation-original');
  const resultEl = win.querySelector('.ai-translation-result');

  // 显示原文
  const originalText = nodesToTranslate.map(n => n.textContent).join('\n\n');
  originalEl.textContent = originalText.substring(0, 500) + (originalText.length > 500 ? '...' : '');
  resultEl.innerHTML = '<em>翻译中...</em>';

  try {
    // 分段翻译，每段独立翻译
    const translationPromises = nodesToTranslate.map(node =>
      translateText(node.textContent.trim(), config)
    );

    const translations = await Promise.all(translationPromises);

    // 在页面中显示双文对照
    nodesToTranslate.forEach((node, index) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'ai-translation-bilingual-wrapper';

      const originalSpan = document.createElement('span');
      originalSpan.className = 'ai-translation-original-inline';
      originalSpan.textContent = node.textContent;

      const translatedSpan = document.createElement('span');
      translatedSpan.className = 'ai-translation-translated-inline';
      translatedSpan.textContent = translations[index];

      wrapper.appendChild(originalSpan);
      wrapper.appendChild(translatedSpan);

      // 保存原始节点用于恢复
      node.dataset.originalText = node.textContent;
      node.dataset.translatedText = translations[index];

      // 用包装器替换原始文本节点
      node.parentNode.insertBefore(wrapper, node);
      node.parentNode.removeChild(node);
    });

    resultEl.innerHTML = `<strong>翻译完成！</strong><br>页面已显示双文对照。`;

    isTranslating = true;

  } catch (error) {
    resultEl.innerHTML = `<em>翻译失败: ${error.message}</em>`;
    console.error('翻译失败:', error);
  }

  // 绑定关闭按钮
  win.querySelector('.ai-translation-close').onclick = () => {
    win.style.display = 'none';
    resetTranslations();
  };

  // 绑定复制按钮
  win.querySelector('.ai-translation-copy').onclick = () => {
    const text = resultEl.textContent.replace('译文：', '').trim();
    navigator.clipboard.writeText(text);
    alert('已复制到剪贴板');
  };

  // 绑定重新翻译按钮
  win.querySelector('.ai-translation-translate').onclick = () => {
    translateMainContent();
  };
}

// 重置翻译
function resetTranslations() {
  // 恢复双文对照
  const bilingualWrappers = document.querySelectorAll('.ai-translation-bilingual-wrapper');
  bilingualWrappers.forEach(wrapper => {
    const originalSpan = wrapper.querySelector('.ai-translation-original-inline');
    if (originalSpan) {
      const textNode = document.createTextNode(originalSpan.textContent);
      wrapper.parentNode.insertBefore(textNode, wrapper);
    }
    wrapper.parentNode.removeChild(wrapper);
  });

  // 移除旧的翻译标记
  const translations = document.querySelectorAll('.ai-translation-inline');
  translations.forEach(el => el.remove());

  const win = document.getElementById('ai-translation-window');
  if (win) {
    win.style.display = 'none';
  }

  isTranslating = false;
}

// 监听文本选择
document.addEventListener('mouseup', async (e) => {
  // 如果点击的是翻译窗口内部，不触发
  if (e.target.closest('#ai-translation-window')) {
    return;
  }

  const selectedText = getSelectedText();

  if (selectedText.length > 0 && selectedText.length < 2000) {
    const config = await getConfig();

    // 如果没有配置，提示用户
    if (!config.apiKey) {
      return; // 不自动翻译，等待用户配置
    }

    try {
      const translatedText = await translateText(selectedText, config);
      showTranslation(selectedText, translatedText);
    } catch (error) {
      console.error('翻译失败:', error);
    }
  }
});

// 监听来自 popup 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'translate') {
    translateMainContent();
  } else if (request.action === 'reset') {
    resetTranslations();
  }
});

// 页面加载完成提示
console.log('AI Translator 已加载');