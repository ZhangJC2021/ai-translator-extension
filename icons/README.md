# 图标文件说明

此目录需要包含以下图标文件：

- icon16.png (16x16 px)
- icon48.png (48x48 px)
- icon128.png (128x128 px)

## 快速生成图标

### 方法一：在线生成

1. 访问 https://www.favicon-generator.org/ 或 https://realfavicongenerator.net/
2. 上传一个基础图片或使用在线设计工具创建
3. 下载生成的图标并重命名为 icon16.png, icon48.png, icon128.png

### 方法二：使用 ImageMagick（命令行）

```bash
# 创建一个渐变色圆圈图标
convert -size 128x128 gradient:#667eea-#764ba2 -gravity center -pointsize 80 -fill white -annotate +0+0 "AI" icon128.png
convert -size 48x48 gradient:#667eea-#764ba2 -gravity center -pointsize 30 -fill white -annotate +0+0 "AI" icon48.png
convert -size 16x16 gradient:#667eea-#764ba2 -gravity center -pointsize 10 -fill white -annotate +0+0 "AI" icon16.png
```

### 方法三：使用 Figma/Sketch

1. 创建 128x128、48x48、16x16 三个画布
2. 使用渐变背景 (#667eea 到 #764ba2)
3. 添加 "AI" 文字或地球图标
4. 导出为 PNG

## 临时解决方案

如果暂时不想创建图标，可以修改 manifest.json 移除图标引用，或者使用浏览器提供的默认图标。