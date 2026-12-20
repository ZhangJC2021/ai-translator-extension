// 存储键名
const STORAGE_KEYS = {
  PROVIDER: 'aiTranslator_provider',
  MODEL: 'aiTranslator_model',
  API_KEY: 'aiTranslator_apiKey',
  BASE_URL: 'aiTranslator_baseUrl',
  SYSTEM_PROMPT: 'aiTranslator_systemPrompt'
};

// 提供商默认配置
const PROVIDER_CONFIGS = {
  openai: {
    baseUrl: 'https://api.openai.com/v1',
    models: ['gpt-4', 'gpt-4-turbo', 'gpt-3.5-turbo'],
    defaultModel: 'gpt-4',
    help: 'OpenAI 官方 API'
  },
  anthropic: {
    baseUrl: 'https://api.anthropic.com/v1',
    models: ['claude-3-opus', 'claude-3-sonnet', 'claude-3-haiku'],
    defaultModel: 'claude-3-sonnet',
    help: 'Anthropic Claude API'
  },
  google: {
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    models: ['gemini-pro', 'gemini-pro-vision'],
    defaultModel: 'gemini-pro',
    help: 'Google Gemini API'
  },
  deepseek: {
    baseUrl: 'https://api.deepseek.com/v1',
    models: ['deepseek-chat', 'deepseek-coder'],
    defaultModel: 'deepseek-chat',
    help: 'DeepSeek API (兼容 OpenAI 格式)'
  },
  ollama: {
    baseUrl: 'http://localhost:11434/v1',
    models: ['llama2', 'mistral', 'codellama'],
    defaultModel: 'llama2',
    help: 'Ollama 本地模型服务 (需先启动 Ollama)'
  },
  custom: {
    baseUrl: '',
    models: [],
    defaultModel: '',
    help: '自定义兼容 OpenAI API 格式的服务'
  }
};

// DOM 元素
const elements = {
  provider: document.getElementById('provider'),
  model: document.getElementById('model'),
  apiKey: document.getElementById('apiKey'),
  baseUrl: document.getElementById('baseUrl'),
  systemPrompt: document.getElementById('systemPrompt'),
  status: document.getElementById('status'),
  providerInfo: document.getElementById('providerInfo'),
  saveBtn: document.getElementById('saveBtn'),
  testBtn: document.getElementById('testBtn'),
  translateBtn: document.getElementById('translateBtn'),
  resetBtn: document.getElementById('resetBtn')
};

// 显示状态消息
function showMessage(message, type = 'success') {
  elements.status.className = `status ${type}`;
  elements.status.textContent = message;
  elements.status.style.display = 'block';

  setTimeout(() => {
    elements.status.style.display = 'none';
  }, 3000);
}

// 更新提供商信息显示
function updateProviderInfo(provider) {
  const config = PROVIDER_CONFIGS[provider];
  if (!config) return;

  if (provider === 'custom') {
    elements.providerInfo.innerHTML = `
      <strong>自定义提供商</strong><br>
      请输入你的 Base URL 和模型名称。<br>
      确保服务兼容 OpenAI API 格式。
    `;
  } else {
    elements.providerInfo.innerHTML = `
      <strong>${config.help}</strong><br>
      默认 Base URL: <code>${config.baseUrl}</code><br>
      推荐模型: ${config.models.join(', ')}
    `;
  }
}

// 加载保存的配置
async function loadConfig() {
  try {
    const data = await chrome.storage.local.get(Object.values(STORAGE_KEYS));

    elements.provider.value = data[STORAGE_KEYS.PROVIDER] || 'openai';
    elements.model.value = data[STORAGE_KEYS.MODEL] || '';
    elements.apiKey.value = data[STORAGE_KEYS.API_KEY] || '';
    elements.baseUrl.value = data[STORAGE_KEYS.BASE_URL] || '';
    elements.systemPrompt.value = data[STORAGE_KEYS.SYSTEM_PROMPT] || '你是一个专业的翻译助手，将以下文本翻译成中文。';

    // 如果模型为空，设置默认模型
    if (!elements.model.value) {
      const provider = elements.provider.value;
      const config = PROVIDER_CONFIGS[provider];
      if (config) {
        elements.model.value = config.defaultModel;
      }
    }

    updateProviderInfo(elements.provider.value);
  } catch (error) {
    console.error('加载配置失败:', error);
  }
}

// 保存配置
async function saveConfig() {
  const provider = elements.provider.value;

  try {
    await chrome.storage.local.set({
      [STORAGE_KEYS.PROVIDER]: provider,
      [STORAGE_KEYS.MODEL]: elements.model.value,
      [STORAGE_KEYS.API_KEY]: elements.apiKey.value,
      [STORAGE_KEYS.BASE_URL]: elements.baseUrl.value,
      [STORAGE_KEYS.SYSTEM_PROMPT]: elements.systemPrompt.value
    });

    showMessage('配置已保存！', 'success');
  } catch (error) {
    console.error('保存配置失败:', error);
    showMessage('保存失败: ' + error.message, 'error');
  }
}

// 测试 API 连接
async function testConnection() {
  const provider = elements.provider.value;
  const model = elements.model.value;
  const apiKey = elements.apiKey.value;
  let baseUrl = elements.baseUrl.value;

  if (!apiKey) {
    showMessage('请先输入 API Key', 'error');
    return;
  }

  if (!baseUrl) {
    const config = PROVIDER_CONFIGS[provider];
    baseUrl = config?.baseUrl;
  }

  if (!baseUrl) {
    showMessage('请输入 Base URL', 'error');
    return;
  }

  showMessage('正在测试连接...', 'success');

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'user', content: 'Hello' }
        ],
        max_tokens: 10
      })
    });

    if (response.ok) {
      showMessage('连接成功！API 工作正常', 'success');
    } else {
      const error = await response.text();
      showMessage(`连接失败: ${response.status}`, 'error');
    }
  } catch (error) {
    console.error('测试连接失败:', error);
    showMessage(`连接失败: ${error.message}`, 'error');
  }
}

// 发送翻译消息到 content script
async function translatePage() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.url) {
    showMessage('无法获取当前页面', 'error');
    return;
  }

  await chrome.tabs.sendMessage(tab.id, { action: 'translate' });
  window.close();
}

// 重置原文
async function resetPage() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.url) {
    showMessage('无法获取当前页面', 'error');
    return;
  }

  await chrome.tabs.sendMessage(tab.id, { action: 'reset' });
  window.close();
}

// 事件监听
elements.provider.addEventListener('change', (e) => {
  const provider = e.target.value;
  const config = PROVIDER_CONFIGS[provider];

  if (config && !elements.model.value) {
    elements.model.value = config.defaultModel;
  }

  if (config && !elements.baseUrl.value) {
    elements.baseUrl.value = config.baseUrl;
  }

  updateProviderInfo(provider);
});

elements.saveBtn.addEventListener('click', saveConfig);
elements.testBtn.addEventListener('click', testConnection);
elements.translateBtn.addEventListener('click', translatePage);
elements.resetBtn.addEventListener('click', resetPage);

// 初始化
loadConfig();
