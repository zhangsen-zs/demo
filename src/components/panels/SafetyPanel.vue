<script setup>
import { useMockData } from '../../utils/mockData'
import PanelHeader from './PanelHeader.vue'

const { safetyList } = useMockData()
</script>

<template>
  <div class="panel">
    <PanelHeader title="安全检测&预警" />
    <div class="table-container">
      <!-- 固定表头 -->
      <table class="data-table header-table">
        <thead>
          <tr>
            <th width="30%">设备编号</th>
            <th width="40%">设备名称</th>
            <th width="30%">设备状态</th>
          </tr>
        </thead>
      </table>
      <!-- 滚动数据区域 -->
      <div class="table-body-wrap">
        <table class="data-table body-table">
          <tbody>
            <tr v-for="(row, i) in safetyList" :key="i">
              <td width="30%">{{ row.deviceId }}</td>
              <td width="40%">{{ row.deviceName }}</td>
              <td width="30%">
                <span :class="['status-badge', row.status === '异常' ? 'abnormal' : 'normal']">
                  <span v-if="row.status === '异常'" class="badge-icon warn">!</span>
                  <span v-else class="badge-icon ok">✓</span>
                  {{ row.status }}
                  <span class="badge-arrow">›</span>
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.table-container {
  padding: 0px 6px;
}
.table-body-wrap {
  max-height: 140px;
  overflow-y: auto;
  margin-top: -1px; /* 修正边框重叠 */
}
.data-table {
  width: 100%;
  font-size: 11px;
  border-collapse: collapse;
  table-layout: fixed; /* 确保列宽固定 */
}
.data-table th,
.data-table td {
  padding: 7px 8px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.data-table th {
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
  text-align: left;
}
.data-table td {
  color: rgba(255, 255, 255, 0.9);
}
.data-table td:last-child {
  text-align: center;
}
/* 滚动条样式微调，避免挤占宽度导致对齐问题 */
.table-body-wrap::-webkit-scrollbar {
  width: 4px; /* 更细的滚动条 */
}
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}
.status-badge.normal {
  background: rgba(82, 196, 26, 0.2);
  color: #52c41a;
}
.status-badge.abnormal {
  background: rgba(245, 34, 45, 0.25);
  color: #ff4d4f;
}
.badge-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  font-size: 9px;
  font-weight: bold;
}
.badge-icon.warn {
  background: #ff4d4f;
  color: #fff;
}
.badge-icon.ok {
  background: #52c41a;
  color: #fff;
}
.badge-arrow {
  margin-left: 4px;
  color: #f5a623;
  font-size: 12px;
}
</style>
