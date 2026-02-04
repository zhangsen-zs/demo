<script setup>
import { ref, onMounted } from 'vue'
import AccessPanel from './panels/AccessPanel.vue'
import ProductionPanel from './panels/ProductionPanel.vue'
import EnergyPanel from './panels/EnergyPanel.vue'
import AssetPanel from './panels/AssetPanel.vue'
import VideoPanel from './panels/VideoPanel.vue'
import SafetyPanel from './panels/SafetyPanel.vue'

const connectStatus = ref('未连接')
const workStatus = ref('作品加载中...')
const hidePanels = ref(false)

const TARGET_ORIGIN = 'https://www.3dnest.cn'
const IFRAME_SRC = 'https://www.3dnest.cn/qverse/work/HaVv0KLK7fi?appKey=j8k3d5r7s2m4b9n1v6x8p5q2z'

onMounted(() => {
  const qverse = document.getElementById('qverse-iframe')
  if (!qverse) return

  const { MessageSDK } = window
  if (!MessageSDK) {
    console.error('MessageSDK 未加载')
    return
  }

  const messageSDK = MessageSDK.connect({
    targetWindow: qverse,
    targetOrigin: TARGET_ORIGIN,
    config: { hide_ui: [] },
  })

  messageSDK.on('connect.ok', () => {
    connectStatus.value = '连接成功'
  })

  messageSDK.on('work.loaded', () => {
    workStatus.value = '作品加载完成'
  })
})
</script>

<template>
  <div class="dashboard">
    <!-- iframe 全屏 -->
    <iframe id="qverse-iframe" class="iframe" :src="IFRAME_SRC" />

    <!-- 顶部状态栏 浮层 -->
    <div class="top-bar">
      <div class="top-left">
        <span class="logo">众趣科技</span>
        <span class="status">{{ connectStatus }} · {{ workStatus }}</span>
      </div>
      <div class="top-center">
        <div class="main-title">工厂园区智慧管理</div>
      </div>
      <div class="top-right">
        <button class="btn-top" @click="hidePanels = !hidePanels">{{ hidePanels ? '显示面板' : '隐藏面板' }}</button>
        <button class="btn-top">联系我们</button>
      </div>
    </div>

    <!-- 左侧面板 浮层 -->
    <aside :class="['sidebar left', { collapsed: hidePanels }]">
      <div class="sidebar-inner">
        <AccessPanel />
        <ProductionPanel />
        <EnergyPanel />
      </div>
    </aside>

    <!-- 右侧面板 浮层 -->
    <aside :class="['sidebar right', { collapsed: hidePanels }]">
      <div class="sidebar-inner">
        <AssetPanel />
        <VideoPanel />
        <SafetyPanel />
      </div>
    </aside>

  </div>
</template>

<style scoped>
.dashboard {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
  display: block;
  z-index: 0;
}

.top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background: linear-gradient(180deg, rgba(2, 12, 26, 0.95) 0%, rgba(2, 12, 26, 0.5) 70%, transparent 100%);
}

.top-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.logo {
  font-size: 14px;
  font-weight: 600;
  color: #00d4ff;
}

.status {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.75);
}

.top-center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
}
.main-title {
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 2px;
}

.top-right {
  display: flex;
  gap: 12px;
}

.btn-top {
  padding: 6px 16px;
  font-size: 12px;
  border: 1px solid rgba(0, 212, 255, 0.5);
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-top:hover {
  background: rgba(0, 212, 255, 0.2);
}

.sidebar {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 5;
  width: 320px;
  overflow: hidden;
  padding: 65px 14px 24px;
  transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.35s ease,
    padding 0.4s ease;
}

.sidebar.left {
  left: 0;
  background: url('https://custom.3dnest.cn/ioc/dsm/assets/img/leftBg.png') no-repeat;
  background-size: 100% 100%;
  background-position: 0 0;
}

.sidebar.right {
  right: 0;
  background: url('https://custom.3dnest.cn/ioc/dsm/assets/img/rightBg.png') no-repeat;
  background-size: 100% 100%;
  background-position: 0 0;
}

.sidebar.collapsed {
  width: 0;
  padding-left: 0;
  padding-right: 0;
  opacity: 0;
  pointer-events: none;
}

.sidebar-inner {
  width: 292px;
  min-height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
}

/* 半透明毛玻璃面板容器 - 与参考图一致的深色半透明 */
.sidebar.left :deep(.panel),
.sidebar.right :deep(.panel) {
  background: rgba(3, 12, 24, 0.3);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(0, 212, 255, 0.25);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  margin-bottom: 14px;
}
.sidebar.left :deep(.panel:last-child),
.sidebar.right :deep(.panel:last-child) {
  margin-bottom: 0;
}

</style>
