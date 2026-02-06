<script setup>
import { useMockData } from '../../utils/mockData'
import PanelHeader from './PanelHeader.vue'

const { productionStats, productionList } = useMockData()
</script>

<template>
  <div class="panel">
    <PanelHeader title="产能检测" />
    <div class="stats-row">
      <div class="stat-card">
        <span class="stat-icon">
          <svg viewBox="0 0 24 24" width="16" height="16"><path fill="#f5a623" d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.5 2h-3l-1.5-2h3zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
        </span>
        <span class="stat-label">今日生产量</span>
        <span class="stat-value">{{ productionStats.todayProduction }}</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">
          <svg viewBox="0 0 24 24" width="16" height="16"><path fill="#f5a623" d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.5 2h-3l-1.5-2h3zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
        </span>
        <span class="stat-label">本月生产量</span>
        <span class="stat-value">{{ productionStats.monthProduction }}</span>
      </div>
    </div>
    <div class="table-container">
      <!-- 固定表头 -->
      <table class="data-table header-table">
        <thead>
          <tr>
            <th width="25%">厂区</th>
            <th width="50%">时间</th>
            <th width="25%">生产量</th>
          </tr>
        </thead>
      </table>
      <!-- 滚动数据区域 -->
      <div class="table-body-wrap">
        <table class="data-table body-table">
          <tbody>
            <tr v-for="(row, i) in productionList" :key="i" :class="{ odd: i % 2 === 1 }">
              <td width="25%">{{ row.area }}</td>
              <td width="50%">{{ row.time }}</td>
              <td width="25%">{{ row.volume }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-row {
  display: flex;
  gap: 12px;
  padding: 14px 14px 12px;
}
.stat-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  background: rgba(30, 40, 55, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
}
.stat-icon {
  display: flex;
  align-items: center;
}
.stat-label {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.6);
}
.stat-value {
  font-size: 15px;
  font-weight: 600;
  color: #fff;
}
.table-container {
  padding: 12px 8px 14px;
}
.table-body-wrap {
  max-height: 100px;
  overflow-y: auto;
  margin-top: -1px;
}
.data-table {
  width: 100%;
  font-size: 11px;
  border-collapse: collapse;
  table-layout: fixed;
}
.data-table th,
.data-table td {
  padding: 5px 6px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.data-table th {
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
}
.data-table td {
  color: rgba(255, 255, 255, 0.9);
}
.table-body-wrap::-webkit-scrollbar {
  width: 4px;
}
.data-table tbody tr.odd {
  background: rgba(255, 255, 255, 0.02);
}
</style>
