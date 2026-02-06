<script setup>
import { ref, computed } from 'vue'
import { useMockData } from '../../utils/mockData'
import PanelHeader from './PanelHeader.vue'

const { equipmentAssetList, buildingAssetList } = useMockData()
const activeTab = ref('equipment')
const currentList = computed(() => activeTab.value === 'equipment' ? equipmentAssetList.value : buildingAssetList.value)
</script>

<template>
  <div class="panel">
    <PanelHeader title="资产管理" />
    <div class="tabs">
      <button :class="['tab', { active: activeTab === 'equipment' }]" @click="activeTab = 'equipment'">设备资产</button>
      <button :class="['tab', { active: activeTab === 'building' }]" @click="activeTab = 'building'">楼宇资产</button>
    </div>
    <div class="list-wrap">
      <div v-for="(item, i) in currentList" :key="i" class="asset-group">
        <div class="asset-parent">
          <span class="parent-name">{{ item.name }}</span>
          <span class="parent-arrow">▲</span>
        </div>
        <div v-for="(child, j) in item.children" :key="j" class="asset-child">
          <span class="child-bar"></span>
          <span class="child-name">{{ child }}</span>
          <span class="child-arrow">»</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  padding: 0;
  margin-top: 8px;
}
.tab {
  flex: 1;
  padding: 8px 12px;
  font-size: 12px;
  border: none;
  background: rgba(20, 30, 50, 0.6);
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: all 0.2s;
}
.tab.active {
  background: rgba(0, 100, 180, 0.4);
  color: #fff;
}
.tab:first-child {
  border-radius: 4px 4px 0 0;
}
.list-wrap {
  padding: 10px 8px 14px;
  max-height: 200px;
  overflow-y: auto;
}
.asset-group {
  margin-bottom: 4px;
}
.asset-parent {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  font-size: 12px;
  color: #fff;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 2px;
}
.parent-arrow {
  font-size: 10px;
  color: #f5a623;
}
.asset-child {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 20px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  cursor: pointer;
}
.asset-child:hover {
  background: rgba(0, 212, 255, 0.06);
}
.child-bar {
  width: 3px;
  height: 12px;
  background: #f5a623;
  border-radius: 1px;
  flex-shrink: 0;
}
.child-name {
  flex: 1;
}
.child-arrow {
  color: #f5a623;
  font-size: 12px;
}
</style>
