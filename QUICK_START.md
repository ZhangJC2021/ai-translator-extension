# 快速使用指南

## 安装步骤

### 1. 准备图标（可选）

在 `icons/` 目录中放入以下图标文件：
- icon16.png (16x16 px)
- icon48.png (48x48 px)
- icon128.png (128x128 px)

如果没有图标，插件仍然可以正常工作，只是会使用默认图标。

### 2. 加载到浏览器

**Chrome:**
1. 打开 `chrome://extensions/`
2. 开启右上角的"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择 `ai-translator-extension` 文件夹

**Edge:**
1. 打开 `edge://extensions/`
2. 开启左下角的"开发人员模式"
3. 点击"加载解压缩的扩展"
4. 选择 `ai-translator-extension` 文件夹

### 3. 配置 API

1. 点击浏览器工具栏中的插件图标（🌐）
2. 选择模型提供商
3. 输入你的 API Key
4. (可选) 自定义 Base URL 和系统提示词
5. 点击"保存配置"
6. 点击"测试连接"验证

### 4. 开始翻译

**方式一：选中文字**
- 在网页中选中任意文字，插件会自动翻译

**方式二：翻译整个页面**
- 点击插件图标，然后点击"翻译当前页面"

## API Key 获取

- **OpenAI**: https://platform.openai.com/api-keys
- **Anthropic**: https://console.anthropic.com/
- **Google**: https://aistudio.google.com/app/apikey
- **DeepSeek**: https://platform.deepseek.com/

## 常见问题

**Q: 翻译失败？**
- 检查 API Key 是否正确
- 检查 API 余额是否充足
- 确认 Base URL 正确

**Q: CORS 错误？**
- 确认 API 端点支持浏览器跨域请求
- 使用代理服务或支持 CORS 的提供商

**Q: 如何使用本地模型？**
- 安装 Ollama: `curl -fsSL https://ollama.ai/install.sh | sh`
- 启动服务: `ollama serve`
- 下载模型: `ollama pull llama2`
- 在插件中选择 "Ollama" 提供商

## 技术支持

遇到问题请查看 README.md 或提交 Issue。