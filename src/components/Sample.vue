<script setup>
import { ref, onMounted } from 'vue'

const connectStatus = ref('未连接')
const workStatus = ref('作品加载中...')

// 配置：targetOrigin 必须与 iframe src 域名一致。若连接失败可尝试 test.3dnest.cn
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

  // 立即连接：必须在 iframe 发送 bridge.init 之前建立监听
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
  <div class="container">
    <iframe id="qverse-iframe" class="iframe" :src="IFRAME_SRC" />
    <div class="status">
      <span>{{ connectStatus }}</span>
      <span>{{ workStatus }}</span>
    </div>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  height: 100%;
  position: relative;
}

.iframe {
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}

.status {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}
</style>
