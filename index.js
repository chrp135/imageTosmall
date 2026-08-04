// 图片处理脚本
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 读取img目录下的所有图片
const imgDir = path.join(__dirname, 'img');
const outputDir = path.join(__dirname, 'output');

// 确保输出目录存在
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

// 获取图片文件列表
const files = fs.readdirSync(imgDir).filter(file => {
  const ext = path.extname(file).toLowerCase();
  return ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext);
});

console.log('找到的图片文件:');
files.forEach(file => {
  console.log(`- ${file}`);
});

console.log(`\n共找到 ${files.length} 个图片文件，开始压缩...`);

// 压缩图片函数
async function compressImage(file) {
  try {
    const inputPath = path.join(imgDir, file);
    const outputPath = path.join(outputDir, file);
    
    // 压缩图片为宽750px，高同比例缩放
    await sharp(inputPath)
      .resize(750) // 设置宽度为750px，高度会自动按比例计算
      .toFile(outputPath);
    
    console.log(`✓ 压缩完成: ${file}`);
  } catch (error) {
    console.error(`✗ 压缩失败: ${file}`, error.message);
  }
}

// 批量处理所有图片
async function processAllImages() {
  for (const file of files) {
    await compressImage(file);
  }
  console.log(`\n压缩任务完成！`);
  console.log(`压缩后的图片保存在: ${outputDir}`);
}

// 执行压缩任务
processAllImages();
