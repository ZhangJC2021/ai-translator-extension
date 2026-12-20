const STORAGE_KEYS = {
  PROVIDER: 'Provider',
  MODEL: 'Model',
  API_KEY: 'ApiKey',
  BASE_URL: 'BaseUrl',
};

const PROVIDER_CONFIGS = {
  deepseek: {
    baseUrl: 'https://api.deepseek.com',
    models: ['deepseek-flash', 'deepseek-v4-pro']
  },
  custom: {
    baseUrl: '',
    models: []
  }
};

const elements = {
  provider: document.getElementById('provider'),
  model: document.getElementById('model'),
  apiKey: document.getElementById('apiKey'),
  baseUrl: document.getElementById('baseUrl'),
  saveBtn: document.getElementById('saveBtn'),
  tranBtn: document.getElementById('tranBtn'),
  resetBtn: document.getElementById('resetBtn'),
};

function renderModelOptions(provider, selectedModel) {
	const config = PROVIDER_CONFIGS[provider];	
	const models = config?.models || [];
	
	elements.model.innerHTML = '';

	models.forEach((m) => {
	    const opt = document.createElement('option');
	    opt.value = m;
	    opt.textContent = m;
	    elements.model.appendChild(opt);
	});
}

async function loadConfig() {
  try {
    const data = await browser.storage.local.get(Object.values(STORAGE_KEYS));

    elements.provider.value = data[STORAGE_KEYS.PROVIDER] || '';
    renderModelOptions(elements.provider.value, data[STORAGE_KEYS.MODEL]);
    elements.apiKey.value = data[STORAGE_KEYS.API_KEY] || '';
    elements.baseUrl.value = data[STORAGE_KEYS.BASE_URL] || '';

  } catch (error) {
    console.error('Load config error: ', error);
  }
}

async function saveConfig() {
  try {
    await browser.storage.local.set({
      [STORAGE_KEYS.PROVIDER]: elements.provider.value,
      [STORAGE_KEYS.MODEL]: elements.model.value,
      [STORAGE_KEYS.API_KEY]: elements.apiKey.value,
      [STORAGE_KEYS.BASE_URL]: elements.baseUrl.value,
    });
	  
    console.log('Save config successfully');
  } catch (error) {
    console.error('Save config error: ', error);
  }
}

async function translatePage() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });

  if (!tab.url) {
    console.error('Fail to fetch this page.');
    return;
  }

  await browser.tabs.sendMessage(tab.id, { action: 'translate' });
  window.close();
}

async function resetPage() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });

  if (!tab.url) {
    console.error('Fail to fetch this page.');
    return;
  }

  await browser.tabs.sendMessage(tab.id, { action: 'reset' });
  window.close();
}

elements.provider.addEventListener('change', (e) => {
  const provider = e.target.value;
  const config = PROVIDER_CONFIGS[provider];

  elements.model.value = config.defaultModel;
  elements.baseUrl.value = config.baseUrl;
});

elements.saveBtn.addEventListener('click', saveConfig);
elements.tranBtn.addEventListener('click', translatePage);
elements.resetBtn.addEventListener('click', resetPage);

loadConfig();
