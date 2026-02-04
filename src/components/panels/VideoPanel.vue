<script setup>
import { ref } from 'vue'
import PanelHeader from './PanelHeader.vue'

const videoSrc = ref('/video/stream.mp4')

function onVideoError() {
  videoSrc.value = 'https://www.w3schools.com/html/mov_bbb.mp4'
}
</script>

<template>
  <div class="panel">
    <PanelHeader title="视频监控" />
    <div class="video-wrap">
      <video
        class="video-player"
        :src="videoSrc"
        autoplay
        muted
        loop
        playsinline
        @error="onVideoError"
      />
    </div>
    <div class="camera-list">
      <div class="camera-item">
        <span class="item-bar"></span>
        <span class="item-name">室外摄像头</span>
        <span class="item-arrow">›</span>
      </div>
      <div class="camera-item">
        <span class="item-bar"></span>
        <span class="item-name">室内摄像头</span>
        <span class="item-arrow">›</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.video-wrap {
  position: relative;
  aspect-ratio: 16/9;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin: 14px 14px 8px;
  overflow: hidden;
}
.video-player {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.camera-list {
  padding: 4px 14px 14px;
}
.camera-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  cursor: pointer;
}
.camera-item:hover {
  background: rgba(0, 212, 255, 0.06);
}
.item-bar {
  width: 3px;
  height: 14px;
  background: #f5a623;
  border-radius: 1px;
  flex-shrink: 0;
}
.item-name {
  flex: 1;
}
.item-arrow {
  color: #f5a623;
  font-size: 14px;
}
</style>
