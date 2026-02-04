/**
 * 工厂园区智慧管理 - Mock 数据
 * 轮询更新：每 4 秒触发一次数据变化
 */

import { ref, onMounted, onUnmounted } from 'vue'

// 能耗折线图需要更多数据点
const energyPoints = 12

// 出入监控
const accessStats = ref({
  totalPeople: 271,
  peopleExited: 20,
  employeesEntered: 201,
  strangersEntered: 50,
  totalVehicles: 180,
  vehiclesExited: 30,
  vehiclesEntered: 130,
  strangerVehiclesEntered: 40,
})

const personnelList = ref([
  { time: '08:10', status: '出', position: '二厂管理', empId: 'ZQ34598', name: '里斯' },
  { time: '08:20', status: '进', position: '二厂管理', empId: 'ZQ34532', name: '文至远' },
  { time: '16:17', status: '进', position: '二厂', empId: 'ZQ34512', name: '世欣源' },
  { time: '09:05', status: '出', position: '办公楼', empId: 'ZQ12003', name: '张三' },
  { time: '10:30', status: '进', position: '厂区3', empId: 'ZQ45601', name: '李四' },
])

const vehicleList = ref([
  { time: '07:45', status: '进', plate: '京A12345', type: '员工车辆' },
  { time: '08:12', status: '出', plate: '京B67890', type: '访客车辆' },
  { time: '11:20', status: '进', plate: '京C11111', type: '物流车辆' },
])

// 产能检测
const productionStats = ref({
  todayProduction: 2061,
  monthProduction: 32061,
})

const productionList = ref([
  { area: '厂区2', time: '2026/02/04 09:00', volume: 478 },
  { area: '厂区3', time: '2026/02/04 10:00', volume: 120 },
  { area: '厂区2', time: '2026/02/04 17:17', volume: 985 },
])

// 能耗监测 - 折线图数据点
function genEnergySeries() {
  const water = []
  const electricity = []
  for (let i = 0; i < energyPoints; i++) {
    water.push(10 + Math.sin(i * 0.8) * 25 + Math.random() * 10)
    electricity.push(20 + Math.cos(i * 0.6) * 20 + Math.random() * 12)
  }
  return { water, electricity }
}

const energyInit = genEnergySeries()
const energyData = ref({
  labels: Array.from({ length: energyPoints }, (_, i) => `${String(Math.floor((i / energyPoints) * 24)).padStart(2, '0')}:00`),
  water: energyInit.water,
  electricity: energyInit.electricity,
})

// 资产管理 - 层级结构
const assetList = ref([
  { name: '办公设备', children: ['多媒体显示屏', '会议桌', '会客沙发', '餐桌'] },
])

// 安全预警
const safetyList = ref([
  { deviceId: 'CV-05115', deviceName: '电压检测', status: '异常' },
  { deviceId: 'CV-05126', deviceName: '温湿度监测A', status: '正常' },
  { deviceId: 'CV-05126', deviceName: '烟雾监测', status: '异常' },
  { deviceId: 'CV-05126', deviceName: '烟雾监测B', status: '异常' },
  { deviceId: 'CV_06001', deviceName: '设备运行监', status: '异常' },
])

const names = ['王五', '赵六', '孙七', '周八', '唐瑞堂', '华佳毅', '滕文杰', '李四风', '达格河']
const positions = ['二厂管理', '二厂', '一厂研发', '厂区2', '厂区3', '办公楼', '仓库']
const areas = ['厂区1', '厂区2', '厂区3', '厂区4']

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function addRandomVariation(base, range) {
  return base + random(-range, range)
}

function updateAccessData() {
  accessStats.value = {
    totalPeople: addRandomVariation(271, 8),
    peopleExited: addRandomVariation(20, 4),
    employeesEntered: addRandomVariation(201, 10),
    strangersEntered: addRandomVariation(50, 4),
    totalVehicles: addRandomVariation(180, 6),
    vehiclesExited: addRandomVariation(30, 3),
    vehiclesEntered: addRandomVariation(130, 6),
    strangerVehiclesEntered: addRandomVariation(40, 3),
  }
  const now = new Date()
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const newEntry = {
    time: timeStr,
    status: random(0, 1) ? '进' : '出',
    position: positions[random(0, positions.length - 1)],
    empId: `ZQ${random(34000, 36000)}`,
    name: names[random(0, names.length - 1)],
  }
  personnelList.value = [newEntry, ...personnelList.value].slice(0, 8)
}

function updateProductionData() {
  productionStats.value = {
    todayProduction: addRandomVariation(2061, 60),
    monthProduction: addRandomVariation(32061, 250),
  }
  const now = new Date()
  const timeStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const newEntry = {
    area: areas[random(0, areas.length - 1)],
    time: timeStr,
    volume: random(80, 1200),
  }
  productionList.value = [newEntry, ...productionList.value].slice(0, 6)
}

function updateEnergyData() {
  const w = energyData.value.water.map((v) => Math.max(5, Math.min(60, addRandomVariation(v, 6))))
  const e = energyData.value.electricity.map((v) => Math.max(5, Math.min(60, addRandomVariation(v, 8))))
  energyData.value = { ...energyData.value, water: w, electricity: e }
}

function updateSafetyData() {
  const statuses = ['正常', '异常']
  safetyList.value = safetyList.value.map((item) => ({
    ...item,
    status: random(0, 4) === 0 ? statuses[0] : statuses[1],
  }))
}

let pollTimer = null
let useCount = 0

export function useMockData() {
  function startPolling() {
    useCount++
    if (pollTimer) return
    pollTimer = setInterval(() => {
      updateAccessData()
      updateProductionData()
      updateEnergyData()
      updateSafetyData()
    }, 4000)
  }

  function stopPolling() {
    useCount--
    if (useCount > 0 || !pollTimer) return
    clearInterval(pollTimer)
    pollTimer = null
  }

  onMounted(startPolling)
  onUnmounted(stopPolling)

  return {
    accessStats,
    personnelList,
    vehicleList,
    productionStats,
    productionList,
    energyData,
    assetList,
    safetyList,
  }
}
