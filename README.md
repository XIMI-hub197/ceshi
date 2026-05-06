# 苹果风格个人简介网站

这是一个受苹果公司设计理念启发的现代化个人简介网站。采用简洁、优雅的设计风格，融合了苹果 (Apple) 的设计美学。

## 📋 功能特性

- ✨ **现代化设计** - 采用苹果风格的简洁设计语言
- 🎨 **响应式布局** - 完全适配各种设备和屏幕尺寸
- 🚀 **流畅动画** - 优雅的页面过渡和交互动画
- 📱 **移动优先** - 优先考虑移动设备的用户体验
- ⚡ **高性能** - 轻量级代码，快速加载
- 🎯 **易于定制** - 清晰的代码结构，方便修改内容

## 🏗️ 项目结构

```
apple-portfolio/
├── index.html      # 主HTML文件
├── styles.css      # 样式文件
├── script.js       # JavaScript交互脚本
└── README.md       # 项目说明
```

## 📖 页面部分说明

### 1. 导航栏 (Navbar)
- 固定导航栏，支持平滑滚动导航
- 毛玻璃效果背景（backdrop blur）
- 响应式菜单

### 2. 英雄区段 (Hero)
- 大标题和副标题展示
- 行动按钮
- 个人头像或品牌图示

### 3. 关于我 (About)
- 三个特点卡片展示
- 悬停效果
- 简明描述

### 4. 技能 (Skills)
- 技能进度条展示
- 百分比显示
- 动画效果

### 5. 项目展示 (Projects)
- 项目卡片网格
- 项目描述和标签
- 悬停效果

### 6. 联系方式 (Contact)
- 多种联系方式展示
- 图标和链接

## 🎨 颜色方案

- 主色：蓝色 (#0071e3) - Apple 官方蓝
- 背景：白色 (#fff)
- 次要背景：浅灰 (#f5f5f7)
- 文字主色：深灰 (#1d1d1f)
- 文字次色：中灰 (#6f6f77)

## 💻 快速开始

1. 在 VS Code 中打开项目文件夹
2. 使用 Live Server 扩展预览网站
   - 右键 `index.html` → "Open with Live Server"
3. 或在浏览器中直接打开 `index.html`

## 🔧 定制指南

### 修改个人信息
编辑 `index.html` 中的以下内容：
- 英雄标题：修改 `<h1 class="hero-title">` 的内容
- 个人描述：修改 `<p class="hero-description">` 的内容
- 关于我信息：修改各个 `.about-card` 的内容
- 联系信息：修改 `.contact-item` 中的邮箱和社交媒体链接

### 修改样式
编辑 `styles.css` 中的 CSS 变量：
```css
:root {
    --primary-color: #0071e3;    /* 主色 */
    --secondary-color: #f5f5f7;  /* 次要背景色 */
    --text-primary: #1d1d1f;     /* 主文字色 */
    --text-secondary: #6f6f77;   /* 次文字色 */
    /* ... 其他变量 */
}
```

### 添加真实图片
在 `index.html` 中替换占位符：
```html
<!-- 替换英雄头像 -->
<div class="image-placeholder">
    <img src="your-image.jpg" alt="Profile">
</div>

<!-- 替换项目图片 -->
<div class="project-image">
    <img src="project-image.jpg" alt="Project">
</div>
```

## 📱 响应式断点

- 桌面版：1024px 及以上
- 平板版：768px - 1023px
- 手机版：480px - 767px
- 小屏幕：小于 480px

## 🌐 浏览器兼容性

- Chrome（最新版本）
- Firefox（最新版本）
- Safari（最新版本）
- Edge（最新版本）

## 📝 许可证

此项目采用 MIT 许可证。可自由使用、修改和分发。

## 💡 建议

- 替换占位符内容为真实的个人信息
- 添加真实的项目图片和描述
- 根据需要自定义颜色和字体
- 考虑添加动态效果（如滚动动画）
- 测试所有链接确保正常工作

## 📞 技术栈

- HTML5
- CSS3（包括 Grid、Flexbox、动画等）
- Vanilla JavaScript
- 跨浏览器兼容

---

祝你的网站获得成功！🎉
