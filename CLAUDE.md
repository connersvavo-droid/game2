# 摸鱼岛 · 项目规范

## 项目定位
工位 5 分钟的"合法放松区"——轻量网页小游戏合集，伪装成"团队协作看板"。

## 技术栈（无构建、零依赖）
- 纯静态 HTML + CSS + 原生 JS
- 无 npm、无 webpack、无框架
- 单页 index.html + 12 个独立 game/*.html（iframe 加载）
- localStorage 存收藏和摸鱼计时

## 文件结构约定
```
moyu-island/
├── index.html           # 首页 + 路由
├── styles.css           # 设计系统（CSS 变量 + 组件）
├── app.js               # 主逻辑（老板键/时钟/收藏/游戏启动）
├── games/
│   └── bubbles.html     # 每个游戏一个文件夹或独立 html
└── assets/              # 仅在需要时放静态资源
```

## 设计系统（强约束）
- **配色**：见 styles.css 的 :root 变量，禁止使用 #FF0000 / #00FF00 等刺眼色
- **字体**：PingFang SC / 思源黑体；数字用 JetBrains Mono
- **圆角**：卡片 16px，按钮 12px
- **阴影**：0 2px 12px rgba(44, 42, 40, 0.06)
- **间距**：8px 栅格（8/16/24/32/48）

## 编码规范
- 中文 UI 文案，代码/变量/文件名用英文
- 不用框架/不用 jQuery
- 不用 emoji 在 UI 装饰位置（用 CSS 画图标），但 emoji 偶尔点缀文案可接受
- 不引入外部 CDN（保证打开快）
- 暗色模式跟随系统
- **游戏页面用原生 DOM API**：`document.getElementById()`，**不要** 用 `app.js` 里的 `$`/`$$` 简写——iframe 是独立 window，跨页面访问不到

## 关键功能（不可砍）
1. **老板键 B**：全屏覆盖一层"Excel 报表"伪装页
2. **伪装标签**：一键把标签页切到"周报 - 团队协作平台"
3. **实时时钟**：每秒更新
4. **摸鱼计时**：localStorage 累计
5. **游戏用 iframe 加载**：互不干扰
6. **iframe 内 ESC 退出**：游戏页用 `window.parent.postMessage({type:'escape'},'*')` 通知父页面，父页面在 `app.js` 监听 `message` 事件并关闭 modal（不能用 `keydown` 冒泡，跨 iframe 不通）

## 启动方式
```bash
cd moyu-island
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## 维护注意
- 新增游戏：在 `games/` 下新建 `xxx.html`，在 `app.js` 的 GAMES 数组登记
- 改配色：只改 styles.css 的 :root 变量
- 禁止：弹窗、推送、声音外放、外部资源请求
