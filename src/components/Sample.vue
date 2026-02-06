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
const toastMsg = ref('')
const showToast = ref(false)

const showToastMessage = (msg) => {
  toastMsg.value = msg
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    showToastMessage('复制成功')
  } catch (err) {
    console.error('复制失败:', err)
  }
}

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
        <div class="contact-wrapper">
          <button class="btn-top">联系我们</button>
          <div class="contact-tooltip">
            <span>联系电话：400-779-7900</span>
            <div class="copy-icon" @click="copyToClipboard('400-779-7900')" title="复制">
              <svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M720 192h-544A80.096 80.096 0 0 0 96 272v608C96 924.128 131.904 960 176 960h544c44.128 0 80-35.872 80-80V272c0-44.128-35.872-80-80-80z m16 688c0 8.8-7.2 16-16 16h-544a16.032 16.032 0 0 1-16-16V272c0-8.8 7.2-16 16-16h544c8.8 0 16 7.2 16 16v608z" fill="#ffffff"></path><path d="M848 64h-544a32 32 0 0 0 0 64h544a16.032 16.032 0 0 1 16 16v608a32 32 0 1 0 64 0V144c0-44.128-35.872-80-80-80z" fill="#ffffff"></path></svg>
            </div>
          </div>
        </div>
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

    <!-- 消息提示 -->
    <div class="toast-message" :class="{ show: showToast }">
      {{ toastMsg }}
    </div>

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
  width: 340px;
  overflow: hidden;
  padding: 65px 10px 40px;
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
  width: 320px;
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

.contact-wrapper {
  position: relative;
  display: inline-block;
}

.contact-tooltip {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 12px;
  padding: 12px 16px;
  background: rgba(43, 82, 128, 0.9);
  border-radius: 4px;
  color: #fff;
  font-size: 14px;
  white-space: nowrap;
  display: none;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 100;
}

.contact-wrapper:hover .contact-tooltip {
  display: flex;
}

.contact-tooltip::before {
  content: '';
  position: absolute;
  top: -6px;
  right: 20px;
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 6px solid rgba(43, 82, 128, 0.9);
}

.contact-tooltip::after {
  content: '';
  position: absolute;
  top: -12px;
  left: 0;
  width: 100%;
  height: 12px;
  background: transparent;
}

.copy-icon {
  cursor: pointer;
  display: flex;
  align-items: center;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.copy-icon:hover {
  opacity: 1;
}

.toast-message {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
  z-index: 9999;
}

.toast-message.show {
  opacity: 1;
}

</style>
