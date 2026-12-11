# 活态剖面图集

> 一本会动的剖面插画图鉴 —— 将经典建筑与机械按真实米制比例剖开，以纯程序化钢笔墨线与水彩风实时绘制。

## 在线浏览

- **GitHub Pages 在线访问**：<https://raychen3393.github.io/living-cutaways/>

## 亮点特性

- **全量简体中文注释**：覆盖首页画廊 15 个历史剖面场景与附带的 11 个扩展场景（共 26 个场景、26,026 条词条），包括标题、专题导览、编号热点与真实数据表、分区标注、机关动作说明、人物姓名/身份/实时行为台词与画布注释。
- **纯前端离线运行**：无外部框架依赖，克隆或下载仓库后直接双击 `index.html` 即可在浏览器离线查看。
- **丰富的交互体验**：
  - 拖动平移、滚轮/双指缩放，支持键盘方向键与 `+`/`-`
  - 点击编号圆点查看建筑与机械考据及真实尺寸数据（按 `L` 开关标注）
  - 点击「导览」（快捷键 `T`）沿专题路线自动飞镜游览
  - 点击「机关」触发各场景专属动态演示（如斗兽场展天幕、塔桥起桥叶、火箭号慢动作汽缸演示等）
  - 点击画面中任意人物即可锁定镜头跟随其日常与小剧场

## 目录结构

- `index.html`：画廊目录页与交互查看器界面
- `engine.js`：纯 Canvas 2D 手绘水彩渲染引擎、物理/寻路/群像运行时与 `XS.i18n` 中文运行时本地化层
- `dist/`：打包后的场景主脚本
- `i18n/`：26 个场景的独立中文翻译包与动态文本正则规则
- `scenes/`：画廊目录 `manifest.js` 及场景分模块源码（含泰坦尼克号、国际空间站、大型强子对撞机、哈利法塔等扩展场景）
- `thumbs/`：画廊卡片预览缩略图
<img width="1306" height="808" alt="image" src="https://github.com/user-attachments/assets/a97df448-a699-4dff-ba74-8621c1abce58" />
<img width="1920" height="991" alt="image" src="https://github.com/user-attachments/assets/385fc4dd-fea6-4f8b-b1d7-2db3c87dd110" />
<img width="1920" height="991" alt="image" src="https://github.com/user-attachments/assets/01e98178-21dd-4e98-85bd-d3f961c369de" />
