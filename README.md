# Qverse 3D 空间 Demo

基于 Vue 3 + Vite 的 Qverse 作品嵌入示例。

## 快速开始

```bash
npm install
npm run dev
```

## 项目结构

```
src/
├── components/
│   ├── Sample.vue
│   └── panels/
│       ├── AccessPanel.vue   # 园区出入安全监控
│       ├── ProductionPanel.vue # 产能检测
│       ├── EnergyPanel.vue   # 能耗监测
│       ├── AssetPanel.vue    # 资产管理
│       ├── VideoPanel.vue    # 视频监控（假直播流）
│       └── SafetyPanel.vue   # 安全检测&预警
├── utils/
│   └── mockData.js   # Mock 数据 + 轮询更新（4s）
├── App.vue
├── main.js
└── style.css
```

## 假直播流

将 5 分钟内有人员或物品移动的视频文件命名为 `stream.mp4`，放入 `public/video/` 目录。未放置时使用默认演示视频。

## 配置说明

- **作品链接**: `https://www.3dnest.cn/qverse/work/HaVv0KLK7fi`
- **appKey**: `j8k3d5r7s2m4b9n1v6x8p5q2z`
- **targetOrigin**: 需与 iframe src 域名一致

## 参考文档

- [快速上手](https://openplatform.3dnest.cn/3dspace-sdk/docs/iframe/quick-start.html)
