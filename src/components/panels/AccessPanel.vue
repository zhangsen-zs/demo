<script setup>
import { ref } from 'vue'
import { useMockData } from '../../utils/mockData'
import PanelHeader from './PanelHeader.vue'

const { accessStats, personnelList, vehicleList } = useMockData()
const activeTab = ref('personnel')
</script>

<template>
  <div class="panel">
    <PanelHeader title="园区出入安全监控" />
    <div class="stats-tree">
      <div class="stats-col">
        <div class="stat-row">
          <span class="stat-dot blue"></span>
          <span class="stat-text">总人数 {{ accessStats.totalPeople }}人</span>
        </div>
        <div class="stat-children">
          <div class="stat-row">
            <span class="stat-dot green"></span>
            <span class="stat-text">出去人数 {{ accessStats.peopleExited }}人</span>
          </div>
          <div class="stat-row">
            <span class="stat-dot orange"></span>
            <span class="stat-text">员工进入 {{ accessStats.employeesEntered }}人</span>
          </div>
          <div class="stat-row">
            <span class="stat-dot red"></span>
            <span class="stat-text">陌生人进入 {{ accessStats.strangersEntered }}人</span>
          </div>
        </div>
      </div>
      <div class="stats-col">
        <div class="stat-row">
          <span class="stat-dot blue"></span>
          <span class="stat-text">总车辆数 {{ accessStats.totalVehicles }}辆</span>
        </div>
        <div class="stat-children">
          <div class="stat-row">
            <span class="stat-dot green"></span>
            <span class="stat-text">出去车辆 {{ accessStats.vehiclesExited }}辆</span>
          </div>
          <div class="stat-row">
            <span class="stat-dot orange"></span>
            <span class="stat-text">车辆进入 {{ accessStats.vehiclesEntered }}辆</span>
          </div>
          <div class="stat-row">
            <span class="stat-dot red"></span>
            <span class="stat-text">陌生车辆进入 {{ accessStats.strangerVehiclesEntered }}辆</span>
          </div>
        </div>
      </div>
    </div>
    <div class="tabs">
      <button :class="['tab', { active: activeTab === 'personnel' }]" @click="activeTab = 'personnel'">人员进出情况</button>
      <button :class="['tab', { active: activeTab === 'vehicle' }]" @click="activeTab = 'vehicle'">车辆进出情况</button>
    </div>
    <div class="table-wrap">
      <table v-if="activeTab === 'personnel'" class="data-table">
        <thead>
          <tr>
            <th>时间</th>
            <th>进出情况</th>
            <th>职位</th>
            <th>工号</th>
            <th>姓名</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in personnelList" :key="i">
            <td>{{ row.time }}</td>
            <td>
              <span :class="['status-cell', row.status === '进' ? 'in' : 'out']">
                <span class="status-icon">{{ row.status === '进' ? '→' : '←' }}</span>
                {{ row.status }}
              </span>
            </td>
            <td>{{ row.position }}</td>
            <td>{{ row.empId }}</td>
            <td>{{ row.name }}</td>
          </tr>
        </tbody>
      </table>
      <table v-else class="data-table">
        <thead>
          <tr>
            <th>时间</th>
            <th>进出情况</th>
            <th>车牌</th>
            <th>类型</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in vehicleList" :key="i">
            <td>{{ row.time }}</td>
            <td>
              <span :class="['status-cell', row.status === '进' ? 'in' : 'out']">
                <span class="status-icon">{{ row.status === '进' ? '→' : '←' }}</span>
                {{ row.status }}
              </span>
            </td>
            <td>{{ row.plate }}</td>
            <td>{{ row.type }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.stats-tree {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 14px 14px 12px;
}
.stats-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.stat-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.9);
}
.stat-dot {
  width: 8px;
  height: 8px;
  border-radius: 1px;
  flex-shrink: 0;
}
.stat-dot.blue { background: #1890ff; }
.stat-dot.green { background: #52c41a; }
.stat-dot.orange { background: #fa8c16; }
.stat-dot.red { background: #f5222d; }
.stat-children {
  padding-left: 14px;
  border-left: 1px solid rgba(255, 255, 255, 0.15);
  margin-left: 4px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.tabs {
  display: flex;
  padding: 0 14px;
  margin-top: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.tab {
  padding: 8px 12px;
  font-size: 12px;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
}
.tab.active {
  color: #00d4ff;
  border-bottom-color: #00d4ff;
}
.table-wrap {
  padding: 8px 14px 14px;
  max-height: 120px;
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
.status-cell {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.status-cell.in { color: #1890ff; }
.status-cell.out { color: #52c41a; }
.status-icon {
  font-size: 10px;
  font-weight: bold;
}
</style>
