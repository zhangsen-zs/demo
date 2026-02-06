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
  { time: '08:10', status: '出', position: '二厂管理', empId: 'ZQ34598', name: '刘芳' },
  { time: '08:20', status: '进', position: '二厂管理', empId: 'ZQ34532', name: '文至远' },
  { time: '16:17', status: '进', position: '二厂', empId: 'ZQ34512', name: '世欣源' },
  { time: '09:05', status: '出', position: '办公楼', empId: 'ZQ12003', name: '姜凌晶' },
  { time: '10:30', status: '进', position: '厂区3', empId: 'ZQ45601', name: '尤伟洋' },
])

const vehicleList = ref([
  { time: '15:48', status: '出', plate: 'D123293', type: '中型货车', name: '李涵涵' },
  { time: '15:48', status: '进', plate: 'D123904', type: '中型货车', name: '尤伟洋' },
  { time: '15:48', status: '出', plate: 'D123325', type: '中型货车', name: '姜凌晶' },
  { time: '15:46', status: '进', plate: 'D123111', type: '小型货车', name: '张伟' },
  { time: '15:45', status: '出', plate: 'D123222', type: '物流车', name: '王强' },
  { time: '15:42', status: '进', plate: 'D123333', type: '访客车', name: '刘芳' },
])

// 产能检测
const productionStats = ref({
  todayProduction: 2061,
  monthProduction: 32061,
})

const productionList = ref([
  { area: '厂区2', time: '2026/02/04 09:00', volume: 478 },
  { area: '厂区3', time: '2026/02/04 10:00', volume: 120 },
  { area: '厂区2', time: '2026/02/04 17:17', volume: 785 },
  { area: '厂区1', time: '2026/02/05 17:17', volume: 985 },
  { area: '厂区2', time: '2026/02/04 17:18', volume: 457 },
  { area: '厂区4', time: '2026/01/04 15:17', volume: 857 },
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

// 资产管理 - 设备资产（层级结构）
const equipmentAssetList = ref([
  { name: '办公设备', children: ['多媒体显示屏', '会议桌', '会客沙发', '餐桌', '投影仪', '音响系统', '打印机', '扫描仪'] },
  { name: '车间设备', children: ['摄像头设备', 'POT设备', 'HT设备', 'YIZ设备', '数控机床', '冲压机', '焊接设备', '传送带'] },
  { name: '新能源发电储能', children: ['磷酸铁锂电池A', '微电网储能', '光伏逆变器', '风力发电机组'] },
  { name: '安防设备', children: ['门禁系统', '监控摄像头', '消防报警器', '烟感探测器'] },
  { name: '配电设备', children: ['高压柜', '低压柜', '变压器', 'UPS电源'] },
])

// 资产管理 - 楼宇资产（层级结构）
const buildingAssetList = ref([
  { name: '工厂园区', children: ['厂房1', '厂房2', '厂房3', '厂房4', '厂房5', '仓库A', '仓库B'] },
  { name: '办公楼', children: ['1F大厅', '2F研发部', '3F行政部', '4F会议室', '5F休息区', '24F', '30F'] },
  { name: '配套设施', children: ['地下车库', '食堂', '宿舍楼', '健身房', '医务室'] },
  { name: '室外区域', children: ['厂区道路', '绿化带', '停车场', '装卸区'] },
])

// 安全预警
const safetyList = ref([
  { deviceId: 'CV-05115', deviceName: '电压检测', status: '异常' },
  { deviceId: 'CV-05126', deviceName: '温湿度监测A', status: '正常' },
  { deviceId: 'CV-05127', deviceName: '烟雾监测A', status: '异常' },
  { deviceId: 'CV-05128', deviceName: '烟雾监测B', status: '异常' },
  { deviceId: 'CV-06001', deviceName: '设备运行监', status: '异常' },
  { deviceId: 'CV-06002', deviceName: '红外入侵', status: '正常' },
  { deviceId: 'CV-06003', deviceName: '门禁状态', status: '正常' },
  { deviceId: 'CV-06004', deviceName: '水浸监测', status: '异常' },
  { deviceId: 'CV-06005', deviceName: '气体检测', status: '正常' },
  { deviceId: 'CV-06006', deviceName: '振动监测', status: '正常' },
  { deviceId: 'CV-06007', deviceName: '噪音监测', status: '异常' },
  { deviceId: 'CV-06008', deviceName: '粉尘监测', status: '正常' },
  { deviceId: 'CV-06009', deviceName: '光照监测', status: '正常' },
  { deviceId: 'CV-06010', deviceName: '气压监测', status: '正常' },
  { deviceId: 'CV-06011', deviceName: '流量监测', status: '异常' },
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
    equipmentAssetList,
    buildingAssetList,
    safetyList,
  }
}
