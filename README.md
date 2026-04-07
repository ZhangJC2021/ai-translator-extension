# AI Translator - 智能双文翻译插件

一个功能强大的 Chrome/Edge 浏览器插件，使用 AI 大模型进行网页翻译，支持双语对照显示。

## ✨ 核心特性

- 🌐 **双语对照** - 同时显示原文和译文，对比学习更高效
- 🤖 **多模型支持** - 支持 OpenAI、Anthropic、Google、DeepSeek、Ollama 等主流提供商
- 🔑 **灵活配置** - 自定义 API Key、Base URL 和系统提示词
- 🎯 **智能翻译** - 选中文字自动翻译，或翻译整个页面
- 💾 **本地存储** - 所有配置保存在本地浏览器，隐私安全
- 🎨 **精美界面** - 现代化 UI 设计，操作流畅
- 🔄 **一键重置** - 轻松恢复原文内容

## 📸 功能预览

### 选中文字翻译
选中任意文字，自动弹出双语对照窗口：
- **双语对照模式** - 左侧原文，右侧译文
- **仅原文模式** - 只显示原文
- **仅译文模式** - 只显示译文

### 整页翻译
点击插件图标，智能识别页面主要内容，批量翻译并显示双文对照。

## 🚀 快速开始

### 安装插件

**Chrome:**
1. 打开 `chrome://extensions/`
2. 开启"开发者模式"（右上角开关）
3. 点击"加载已解压的扩展程序"（左上角）
4. 选择 `ai-translator-extension` 文件夹

**Edge:**
1. 打开 `edge://extensions/`
2. 开启"开发人员模式"（左下角）
3. 点击"加载解压缩的扩展"（左侧）
4. 选择 `ai-translator-extension` 文件夹

### 配置 API

1. 点击浏览器工具栏中的插件图标（🌐）
2. 选择模型提供商：
   - **OpenAI** - GPT-4, GPT-3.5-turbo
   - **Anthropic** - Claude-3 系列
   - **Google** - Gemini Pro
   - **DeepSeek** - DeepSeek Chat
   - **Ollama** - 本地模型（需先安装 Ollama）
   - **自定义** - 任何兼容 OpenAI API 格式的服务
3. 输入 API Key（在对应平台上获取）
4. 设置 Base URL（可选，留空使用默认）
5. 自定义系统提示词（可选）
6. 点击"保存配置"
7. 点击"测试连接"验证 API 配置

### 使用翻译

#### 方式一：选中文字翻译
1. 在网页中选中任意文字
2. 插件会自动调用 AI 翻译
3. 翻译结果会显示在浮窗中，支持三种显示模式

#### 方式二：翻译整个页面
1. 点击插件图标
2. 点击"翻译当前页面（双文对照）"
3. 插件会智能识别主要内容并翻译
4. 翻译后的内容会以双文对照形式显示在页面中

#### 方式三：重置原文
1. 点击插件图标
2. 点击"恢复原文"按钮

## 📋 支持的提供商

| 提供商 | 模型 | API 文档 | 获取 API Key |
|--------|------|----------|--------------|
| OpenAI | GPT-4, GPT-3.5-turbo | [OpenAI Docs](https://platform.openai.com/docs) | [获取 Key](https://platform.openai.com/api-keys) |
| Anthropic | Claude-3 Opus/Sonnet/Haiku | [Anthropic Docs](https://docs.anthropic.com) | [获取 Key](https://console.anthropic.com/) |
| Google | Gemini Pro/Vision | [Google AI Docs](https://ai.google.dev) | [获取 Key](https://aistudio.google.com/app/apikey) |
| DeepSeek | DeepSeek Chat/Coder | [DeepSeek Docs](https://platform.deepseek.com/docs) | [获取 Key](https://platform.deepseek.com/) |
| Ollama | LLaMA, Mistral 等 | [Ollama Docs](https://ollama.ai/docs) | 本地部署 |
| 自定义 | 任意兼容 OpenAI API 格式 | - | - |

## 🔧 配置说明

### API Key 获取

- **OpenAI**: https://platform.openai.com/api-keys
- **Anthropic**: https://console.anthropic.com/
- **Google**: https://aistudio.google.com/app/apikey
- **DeepSeek**: https://platform.deepseek.com/

### Base URL 示例

```
OpenAI: https://api.openai.com/v1
Anthropic: https://api.anthropic.com/v1
Google: https://generativelanguage.googleapis.com/v1beta
DeepSeek: https://api.deepseek.com/v1
Ollama: http://localhost:11434/v1
```

### 系统提示词示例

**中文翻译（保留原语气）：**
```
你是一个专业的翻译助手，将以下文本翻译成中文，保持原文的语气和风格。
```

**英文翻译（学术风格）：**
```
Translate the following text into academic English. Maintain precision and formality.
```

**日文翻译（礼貌语）：**
```
以下のテキストを日本語に翻訳してください。丁寧語を使用してください。
```

## 🎯 使用技巧

1. **批量翻译** - 选中多段文字，插件会一次性翻译并显示双文对照
2. **自定义提示词** - 根据不同场景调整系统提示词，获得更精准的翻译
3. **本地模型** - 使用 Ollama 部署本地模型，无需联网
4. **快速测试** - 先用短文本测试 API 配置是否正确
5. **模式切换** - 在浮窗中切换显示模式，适应不同需求

## 🚀 本地模型部署（Ollama）

### 安装 Ollama

**macOS/Linux:**
```bash
curl -fsSL https://ollama.ai/install.sh | sh
```

**Windows:**
下载安装包：https://ollama.ai/download

### 下载模型

```bash
# 下载 LLaMA2 模型
ollama pull llama2

# 下载 Mistral 模型
ollama pull mistral

# 下载 CodeLlama 模型
ollama pull codellama
```

### 在插件中使用

1. 启动 Ollama 服务：`ollama serve`
2. 在插件中选择 "Ollama" 提供商
3. Base URL 默认为 `http://localhost:11434/v1`
4. 模型名称填写你下载的模型（如 `llama2`）

## 🔒 隐私安全

- ✅ 所有 API Key 仅保存在本地浏览器 `storage.local`
- ✅ 不会上传任何数据到第三方服务器
- ✅ 支持 CORS 的 API 端点才能使用
- ✅ 完全开源，代码透明

## 🐛 常见问题

### Q: 翻译失败怎么办？
A: 检查以下几点：
1. API Key 是否正确
2. Base URL 是否正确
3. API 余额是否充足
4. 网络连接是否正常
5. CORS 是否已配置（API 端点需支持浏览器跨域请求）

### Q: 如何使用本地模型？
A: 安装 Ollama 后，在插件中选择 "Ollama" 提供商即可。详见上方"本地模型部署"章节。

### Q: 可以同时使用多个提供商吗？
A: 当前版本只支持一个活跃配置。如需切换，可以在 popup 中重新选择提供商并保存。

### Q: 翻译速度慢怎么办？
A:
1. 选择更快的模型（如 GPT-3.5-turbo 而非 GPT-4）
2. 使用本地模型（Ollama）
3. 减少翻译文本长度

### Q: CORS 错误怎么办？
A: 某些 API 端点不支持浏览器跨域请求。可以：
1. 使用支持 CORS 的提供商（如 OpenAI）
2. 使用本地代理服务
3. 使用支持 CORS 的第三方服务

## 🛠️ 开发计划

- [ ] 支持更多语言对
- [ ] 添加翻译历史记录
- [ ] 添加快捷键支持
- [ ] 支持更多提供商（Azure OpenAI、Groq 等）
- [ ] 添加翻译质量评分
- [ ] 支持导入/导出配置
- [ ] 支持批量翻译多个页面

## 📁 项目结构

```
ai-translator-extension/
├── manifest.json          # 插件配置文件
├── popup.html             # 配置界面
├── popup.js               # 配置逻辑
├── content.js             # 翻译功能（双文对照）
├── content.css            # 翻译样式
├── background.js          # 后台服务
├── icons/                 # SVG 图标
│   ├── icon16.svg
│   ├── icon48.svg
│   └── icon128.svg
├── README.md              # 项目文档
├── QUICK_START.md         # 快速开始
└── package.json           # 项目配置
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

贡献指南：
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📧 联系方式

如有问题或建议，请提交 Issue。

## 🙏 致谢

感谢以下开源项目的启发：
- [Immersive Translate](https://immersivetranslate.com/)
- [OpenAI API](https://platform.openai.com/)

---

**享受 AI 双文翻译带来的便捷！🎉**

如果觉得这个插件有用，请给个 ⭐️ Star！