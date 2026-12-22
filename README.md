# 个人博客系统（含自选页面：简易计算器）

《Web 前端开发》期末大作业 · 张三（公开版本已隐藏学号、年级与班级信息）

## 在线访问

部署到 GitHub Pages 后，访问地址为：

```
https://<你的GitHub用户名>.github.io/<仓库名>/
```

> 仓库根目录必须包含 `index.html`，并在仓库 Settings → Pages 中选择 `main` 分支 / 根目录。

## 页面清单

| 页面 | 文件 | 说明 |
| --- | --- | --- |
| 主页 | `index.html` | 封面、推荐卡片、分类侧栏、返回顶部 |
| 文章列表 | `article.html` | 列表、复合表头表格、锚点分类 |
| 文章详情 | `article-detail.html` | 语义文本、摘要折叠、音视频播放 |
| 关于我 | `about.html` | 个人简介、锚点目录、特殊字符 |
| 管理员登录 | `login.html` | 表单校验，演示账号 `admin` / `123456` |
| 后台管理 | `admin.html` | Grid 仪表盘、全选反选、倒计时、window.open |
| 发布文章 | `publish.html` | 表单、字数统计、提交校验 |
| 简易计算器（自选） | `calculator.html` | 四则运算、连续计算、键盘与历史记录 |

## 技术栈

HTML5 + CSS3 + 原生 JavaScript，无任何前端框架。样式集中在 `css/style.css`，
公共脚本为 `js/main.js`，计算器脚本为 `js/calculator.js`，体现“结构—表现—行为”分离。

## 本地运行

直接双击 `index.html`，或在 VS Code 中使用 Live Server 打开。

## 目录结构

```
myblog/
├── index.html ... calculator.html
├── css/style.css
├── js/main.js, calculator.js
└── assets/images, assets/media
```

所有资源均使用相对路径，整个文件夹复制到任意位置均可运行。
