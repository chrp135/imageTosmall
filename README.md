# imageTosmall

基于 Node.js 和 Sharp 的批量图片压缩工具，将图片等比缩放至宽度 750px。

## 功能特性

- 批量压缩图片
- 支持格式：JPG、JPEG、PNG、WebP、GIF
- 等比缩放至宽度 750px
- 自动创建输出目录

## 目录结构

```
imageTosmall/
├── img/          # 待处理图片目录
├── output/       # 压缩后图片输出目录
├── index.js      # 主程序
├── package.json
└── README.md
```

## 安装依赖

```bash
npm install
```

## 使用方法

1. 将待压缩图片放入 `img/` 目录
2. 运行脚本：

```bash
node index.js
```

3. 压缩后的图片保存在 `output/` 目录

## 依赖

- [sharp](https://sharp.pixelplumbing.com/) - 高性能图片处理库

## License

MIT
