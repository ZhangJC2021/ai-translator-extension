// Background Service Worker
console.log('AI Translator Background Service Worker 已启动');

// 插件安装时
chrome.runtime.onInstalled.addListener((details) => {
  console.log('AI Translator 已安装', details.reason);

  if (details.reason === 'install') {
    // 首次安装，打开欢迎页面或配置页面
    chrome.tabs.create({ url: 'popup.html' });
  }
});

// 监听来自 content script 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('收到消息:', request);

  if (request.action === 'translate') {
    // 转发到对应的 tab
    chrome.tabs.sendMessage(sender.tab.id, request);
  } else if (request.action === 'reset') {
    chrome.tabs.sendMessage(sender.tab.id, request);
  }
});

// 监听快捷键命令（可选）
chrome.commands.onCommand.addListener((command) => {
  console.log('快捷键命令:', command);

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action: command });
    }
  });
});