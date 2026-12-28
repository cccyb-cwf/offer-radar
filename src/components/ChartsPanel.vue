<template>
  <section class="panel charts-panel">
    <div class="panel-head">
      <div>
        <h2>投递分析</h2>
        <p class="panel-sub">根据你的投递记录实时生成</p>
      </div>
    </div>

    <div class="charts-wrap">
      <div class="chart-card">
        <h3>状态分布</h3>
        <div ref="statusEl" class="chart"></div>
      </div>

      <div class="chart-card">
        <h3>渠道分布</h3>
        <div ref="channelEl" class="chart"></div>
      </div>

      <div v-if="store.total === 0" class="chart-empty">添加投递记录后，图表会自动出现</div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts/core'
import { BarChart, PieChart } from 'echarts/charts'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import { LabelLayout } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { CHANNELS, STATUSES } from '../constants'
import { useApplicationsStore } from '../stores/applications'

echarts.use([
  BarChart,
  PieChart,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  LabelLayout,
  CanvasRenderer,
])

const store = useApplicationsStore()

const statusEl = ref(null)
const channelEl = ref(null)

let statusChart = null
let channelChart = null

function statusOption() {
  const data = STATUSES.map((status) => ({
    name: status.value,
    value: store.items.filter((item) => item.status === status.value).length,
    itemStyle: { color: status.color },
  })).filter((item) => item.value > 0)

  return {
    tooltip: { trigger: 'item' },
    legend: { bottom: 0, textStyle: { color: '#475569' } },
    series: [
      {
        name: '状态分布',
        type: 'pie',
        radius: ['42%', '68%'],
        center: ['50%', '44%'],
        avoidLabelOverlap: true,
        itemStyle: { borderRadius: 6, borderColor: '#ffffff', borderWidth: 2 },
        label: { formatter: '{b} {c}', color: '#334155' },
        data,
      },
    ],
  }
}

function channelOption() {
  const data = CHANNELS.map(
    (channel) => store.items.filter((item) => item.channel === channel).length,
  )

  return {
    tooltip: { trigger: 'axis' },
    grid: { left: 40, right: 16, top: 16, bottom: 32 },
    xAxis: {
      type: 'category',
      data: CHANNELS,
      axisLabel: { color: '#64748b', fontSize: 12 },
      axisLine: { lineStyle: { color: '#cbd5e1' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
    },
    series: [
      {
        name: '投递数',
        type: 'bar',
        barWidth: '46%',
        data,
        itemStyle: { color: '#2e75b6', borderRadius: [6, 6, 0, 0] },
      },
    ],
  }
}

function renderCharts() {
  if (!statusChart || !channelChart) return
  statusChart.setOption(statusOption(), true)
  channelChart.setOption(channelOption(), true)
}

function handleResize() {
  statusChart?.resize()
  channelChart?.resize()
}

onMounted(() => {
  if (!statusEl.value || !channelEl.value) return

  statusChart = echarts.init(statusEl.value)
  channelChart = echarts.init(channelEl.value)
  renderCharts()
  window.addEventListener('resize', handleResize)
})

watch(
  () => store.items,
  () => renderCharts(),
  { deep: true },
)

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  statusChart?.dispose()
  channelChart?.dispose()
})
</script>
