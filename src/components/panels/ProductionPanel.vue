<script setup>
import { useMockData } from '../../utils/mockData'
import PanelHeader from './PanelHeader.vue'

const { productionStats, productionList } = useMockData()
</script>

<template>
  <div class="panel">
    <PanelHeader title="产能检测" />
    <div class="stats-row">
      <div class="stat-card active">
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
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>厂区</th>
            <th>时间</th>
            <th>生产量</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in productionList" :key="i" :class="{ odd: i % 2 === 1 }">
            <td>{{ row.area }}</td>
            <td>{{ row.time }}</td>
            <td>{{ row.volume }}</td>
          </tr>
        </tbody>
      </table>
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
.stat-card.active {
  border-color: rgba(245, 166, 35, 0.4);
  box-shadow: 0 0 12px rgba(245, 166, 35, 0.15);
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
.table-wrap {
  padding: 12px 14px 14px;
  max-height: 100px;
  overflow-y: auto;
}
.data-table {
  width: 100%;
  font-size: 11px;
  border-collapse: collapse;
}
.data-table th,
.data-table td {
  padding: 5px 6px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.data-table th {
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
}
.data-table td {
  color: rgba(255, 255, 255, 0.9);
}
.data-table tbody tr.odd {
  background: rgba(255, 255, 255, 0.02);
}
</style>
