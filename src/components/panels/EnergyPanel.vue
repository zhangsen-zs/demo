<script setup>
import { ref, computed } from 'vue'
import { useMockData } from '../../utils/mockData'
import PanelHeader from './PanelHeader.vue'

const { energyData } = useMockData()
const showWater = ref(true)
const showElectricity = ref(true)

const chartWidth = 260
const chartHeight = 90
const padding = { top: 10, right: 5, bottom: 20, left: 28 }

const maxVal = computed(() => {
  const water = showWater.value ? energyData.value.water : []
  const electricity = showElectricity.value ? energyData.value.electricity : []
  const all = [...water, ...electricity]
  return all.length ? Math.max(...all, 60) : 60
})

function toPath(values) {
  const w = chartWidth - padding.left - padding.right
  const h = chartHeight - padding.top - padding.bottom
  const step = w / (values.length - 1 || 1)
  const pts = values.map((v, i) => ({
    x: padding.left + i * step,
    y: padding.top + h - (v / maxVal.value) * h
  }))
  if (pts.length < 2) return ''
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1]
    const p1 = pts[i]
    const cp = { x: (p0.x + p1.x) / 2, y: p0.y }
    const cp2 = { x: (p0.x + p1.x) / 2, y: p1.y }
    d += ` C ${cp.x} ${cp.y} ${cp2.x} ${cp2.y} ${p1.x} ${p1.y}`
  }
  return d
}

function toAreaPath(values) {
  const w = chartWidth - padding.left - padding.right
  const h = chartHeight - padding.top - padding.bottom
  const step = w / (values.length - 1 || 1)
  const pts = values.map((v, i) => ({
    x: padding.left + i * step,
    y: padding.top + h - (v / maxVal.value) * h
  }))
  if (pts.length < 2) return ''
  const bottomY = padding.top + h
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1]
    const p1 = pts[i]
    const cp = { x: (p0.x + p1.x) / 2, y: p0.y }
    const cp2 = { x: (p0.x + p1.x) / 2, y: p1.y }
    d += ` C ${cp.x} ${cp.y} ${cp2.x} ${cp2.y} ${p1.x} ${p1.y}`
  }
  d += ` L ${pts[pts.length - 1].x} ${bottomY} L ${pts[0].x} ${bottomY} Z`
  return d
}

const waterPath = computed(() => toPath(energyData.value.water))
const waterAreaPath = computed(() => toAreaPath(energyData.value.water))
const electricityPath = computed(() => toPath(energyData.value.electricity))
const electricityAreaPath = computed(() => toAreaPath(energyData.value.electricity))
</script>

<template>
  <div class="panel">
    <PanelHeader title="能耗监测" />
    <div class="chart-wrap">
      <div class="legend">
        <span
          class="legend-item"
          :class="{ inactive: !showWater }"
          @click="showWater = !showWater"
        >
          <i class="dot water"></i>用水量
        </span>
        <span
          class="legend-item"
          :class="{ inactive: !showElectricity }"
          @click="showElectricity = !showElectricity"
        >
          <i class="dot electricity"></i>用电量
        </span>
      </div>
      <svg :viewBox="`0 0 ${chartWidth} ${chartHeight}`" class="chart-svg" preserveAspectRatio="xMidYMid meet">
        <!-- Y 网格线 -->
        <line v-for="i in 6" :key="'g' + i"
          :x1="padding.left"
          :y1="padding.top + (chartHeight - padding.top - padding.bottom) * (i - 1) / 5"
          :x2="chartWidth - padding.right"
          :y2="padding.top + (chartHeight - padding.top - padding.bottom) * (i - 1) / 5"
          class="grid-line"
        />
        <!-- Y 轴刻度 -->
        <text v-for="i in 7" :key="'y' + i"
          :x="padding.left - 6"
          :y="padding.top + (chartHeight - padding.top - padding.bottom) * (i - 1) / 6"
          class="y-label"
          dominant-baseline="middle"
        >{{ Math.round(maxVal * (1 - (i - 1) / 6)) }}</text>
        <!-- 用水量填充 -->
        <path v-show="showWater" :d="waterAreaPath" class="area water-area" />
        <!-- 用电量填充 -->
        <path v-show="showElectricity" :d="electricityAreaPath" class="area electricity-area" />
        <!-- 用水量线 -->
        <path v-show="showWater" :d="waterPath" class="line water-line" fill="none" stroke-width="1.5" />
        <!-- 用电量线 -->
        <path v-show="showElectricity" :d="electricityPath" class="line electricity-line" fill="none" stroke-width="1.5" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.chart-wrap {
  padding: 0px 14px;
}
.legend {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-bottom: 26px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
}
.legend-item {
  cursor: pointer;
  user-select: none;
  transition: opacity 0.2s;
}
.legend-item:hover {
  opacity: 0.9;
}
.legend-item.inactive {
  opacity: 0.4;
}
.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: middle;
}
.dot.water {
  background: #1890ff;
}
.dot.electricity {
  background: #13c2c2;
}
.chart-svg {
  width: 100%;
  height: 100px;
}
.grid-line {
  stroke: rgba(255, 255, 255, 0.08);
  stroke-width: 1;
  stroke-dasharray: 4 2;
}
.y-label {
  font-size: 10px;
  fill: rgba(255, 255, 255, 0.5);
  text-anchor: end;
}
.water-area {
  fill: rgba(24, 144, 255, 0.2);
}
.electricity-area {
  fill: rgba(19, 194, 194, 0.2);
}
.water-line {
  stroke: #1890ff;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.electricity-line {
  stroke: #13c2c2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
