# GitHub 上传指南

## 方式一：通过 GitHub 网页创建仓库

### 1. 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `ai-translator-extension`
   - **Description**: `AI 翻译浏览器插件，支持双语对照显示，兼容 OpenAI、Anthropic、Google 等主流大模型`
   - **Public/Private**: 根据需要选择
   - **Initialize with**: ❌ 不勾选（我们已经初始化了）
3. 点击 "Create repository"

### 2. 推送代码到 GitHub

创建仓库后，GitHub 会显示推送命令。执行以下命令：

```bash
cd /home/node/.openclaw/workspace-dev/ai-translator-extension

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/ai-translator-extension.git

# 推送代码
git branch -M main
git push -u origin main
```

### 3. 认证

如果推送时要求认证：
- 使用 Personal Access Token（推荐）：
  1. 访问 https://github.com/settings/tokens
  2. 点击 "Generate new token" → "Generate new token (classic)"
  3. 勾选 `repo` 权限
  4. 生成并复制 token
  5. 推送时用户名输入你的 GitHub 用户名，密码输入 token

---

## 方式二：使用 GitHub CLI（已安装 gh 命令）

```bash
cd /home/node/.openclaw/workspace-dev/ai-translator-extension

# 创建仓库并推送
gh repo create ai-translator-extension --public --source=. --remote=origin --push
```

如果创建私有仓库，使用 `--private` 参数。

---

## 推送后的仓库信息

创建成功后，你的仓库地址将是：
```
https://github.com/YOUR_USERNAME/ai-translator-extension
```

---

## 添加仓库说明和标签

推送成功后，建议在 GitHub 仓库页面添加：

### Topics（标签）
在仓库页面的 "About" 部分，添加以下标签：
```
chrome-extension
ai-translation
bilingual-translation
openai
anthropic
google-gemini
deepseek
browser-extension
translation-tool
```

### Badge（徽章）

在 README.md 顶部添加以下徽章：

```markdown
![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-green)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT%204-blue)
![Anthropic](https://img.shields.io/badge/Anthropic-Claude%203-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)
```

---

## Release 版本发布

首次发布版本：

```bash
cd /home/node/.openclaw/workspace-dev/ai-translator-extension

# 创建标签
git tag -a v1.0.0 -m "Initial release: 双文对照翻译插件"

# 推送标签
git push origin v1.0.0
```

然后在 GitHub 仓库页面：
1. 点击 "Releases" → "Create a new release"
2. 选择标签 `v1.0.0`
3. 填写发布说明
4. 点击 "Publish release"

---

## 构建发布包

```bash
cd /home/node/.openclaw/workspace-dev/ai-translator-extension

# 创建发布包（排除不必要的文件）
zip -r ai-translator-extension-v1.0.0.zip . -x ".git/*" "node_modules/*" ".DS_Store" "*.log"
```

然后在 GitHub Release 中上传这个 zip 文件，用户可以直接下载使用。

---

## 后续维护

### 更新代码

```bash
# 修改代码后
git add .
git commit -m "feat: 添加新功能描述"
git push
```

### 创建新版本

```bash
# 创建新标签
git tag -a v1.1.0 -m "版本说明"
git push origin v1.1.0
```

---

## 常见问题

### Q: 推送时提示 "Permission denied"？
A: 检查 GitHub 仓库权限，确认你有推送权限。使用 Personal Access Token 而非密码。

### Q: 如何设置分支保护？
A: 在仓库设置中：
1. Settings → Branches
2. 点击 "Add rule"
3. 选择 `main` 分支
4. 勾选 "Require pull request reviews before merging"
5. 保存

### Q: 如何邀请协作者？
A: 在仓库设置中：
1. Settings → Collaborators
2. 点击 "Add people"
3. 输入协作者用户名
4. 选择权限级别
5. 发送邀请

---

## 完成检查清单

- [ ] 创建 GitHub 仓库
- [ ] 推送代码到 GitHub
- [ ] 添加 Topics 标签
- [ ] 添加 Badge 徽章
- [ ] 创建首个 Release
- [ ] 上传发布包（zip）
- [ ] 设置仓库描述
- [ ] （可选）添加 GitHub Pages 文档
- [ ] （可选）添加 GitHub Actions CI/CD

---

上传完成后，将仓库地址分享给用户！🎉