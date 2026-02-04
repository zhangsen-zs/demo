<script setup>
import { useMockData } from '../../utils/mockData'
import PanelHeader from './PanelHeader.vue'

const { safetyList } = useMockData()
</script>

<template>
  <div class="panel">
    <PanelHeader title="安全检测&预警" />
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>设备编号</th>
            <th>设备名称</th>
            <th>设备状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in safetyList" :key="i">
            <td>{{ row.deviceId }}</td>
            <td>{{ row.deviceName }}</td>
            <td>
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
</template>

<style scoped>
.table-wrap {
  padding: 14px 14px 14px;
  max-height: 140px;
  overflow-y: auto;
}
.data-table {
  width: 100%;
  font-size: 11px;
  border-collapse: collapse;
}
.data-table th,
.data-table td {
  padding: 7px 8px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.data-table th {
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
  text-align: center;
}
.data-table td {
  color: rgba(255, 255, 255, 0.9);
}
.data-table td:last-child {
  text-align: center;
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
