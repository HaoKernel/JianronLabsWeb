# Jianron Labs 官网

## 目录结构

```text
.
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── astrotherapist.png
    ├── avatar-placeholder.svg
    ├── jianron-logo.png
    └── wubinhao.avif
```

使用 HTML、CSS 与少量原生 JavaScript。无需安装依赖或构建步骤。可直接打开 `index.html` 预览，也可在项目目录运行：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 头像替换

- Astrotherapist 的原始本地文件已复制到 `assets/astrotherapist.png`。部署时一起上传 `assets` 目录即可。
- Wubinhao 的头像已转存为 `assets/wubinhao.avif`，页面不再依赖 B 站外链。
- NotName 提供的图床地址浏览器返回 404。补到新头像后，将其放入 `assets/` 并修改 `index.html` 中 NotName 对应图片的 `src`。
- 三个头像都带有 `onerror` 回退，资源缺失时显示 `assets/avatar-placeholder.svg`。

## Logo

Logo 文件位于 `assets/jianron-logo.png`，页眉和页脚使用同一张图。替换时保留该文件名，或同步修改 `index.html` 中两处图片路径。

## 待填信息

- 首屏工作室简短介绍
- 三名成员的职责
- 综合防护系统 8 个驱动的真实名称与职责
- 联系方式与备案信息
- NotName 的有效头像文件或 URL

页面将 Jraw Models 作为系列名，将“超级蓝”列为开发中模型。图片理解与“雷霆大思考”按已提供信息列为已有能力。
