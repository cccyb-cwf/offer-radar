# OfferRadar

> 实习投递管理看板：把每一份投递都记下来，追踪进度，分析转化率。

**在线预览：** https://offer-radar-mj7i.vercel.app/

## 功能

- 投递记录新增、编辑、删除
- 状态流转（已投递 / 笔试 / 一面 / 二面 / HR面 / Offer / 已拒）
- 按状态筛选、按公司或岗位搜索
- 统计卡片：总投递、进入面试、Offer、投递 → 面试转化率
- ECharts 图表：状态分布、渠道分布
- `localStorage` 本地持久化，刷新不丢
- 响应式布局，手机上也能用

## 技术栈

- Vue 3（`<script setup>` + Composition API）
- Vite
- Pinia
- ECharts
- 原生 CSS（无 UI 框架）
- localStorage

## 本地运行

```bash
npm install
npm run dev
```

打开终端里提示的地址（通常是 `http://localhost:5173`）。

## 构建

```bash
npm run build
npm run preview
```

构建产物在 `dist/`。

## 部署

Vercel / Netlify 都可以：

- Build Command：`npm run build`
- Output Directory：`dist`
- 其余保持默认

已部署到 Vercel，推送到 main 分支后会自动重新部署：

- 线上地址：https://offer-radar-mj7i.vercel.app/
- GitHub 仓库：https://github.com/cccyb-cwf/offer-radar

## 目录结构

```text
offer-radar/
├─ src/
│  ├─ components/
│  │  ├─ StatsCards.vue        # 顶部统计卡片
│  │  ├─ ApplicationCard.vue   # 单条投递卡片
│  │  ├─ ApplicationForm.vue   # 新增 / 编辑弹窗
│  │  └─ ChartsPanel.vue       # ECharts 图表
│  ├─ stores/
│  │  └─ applications.js       # Pinia 状态与 localStorage 持久化
│  ├─ constants.js             # 状态、渠道配置
│  ├─ App.vue                  # 页面布局与交互
│  ├─ main.js                  # 入口
│  └─ style.css                # 全局样式
├─ index.html
├─ package.json
└─ vite.config.js
```

## 数据存储

数据保存在浏览器本地 `localStorage`，key 为 `offer-radar:applications:v1`，不依赖后端。换设备或清除浏览器数据会丢失。

## 后续可迭代方向

- 接入后端 API 与登录，实现多设备同步
- 导出 / 导入 JSON
- 面试提醒、投递时间线
- 看板拖拽视图
- 投递数据分析（平均响应时间、渠道转化率）
