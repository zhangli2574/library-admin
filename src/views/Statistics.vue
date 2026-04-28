<template>
  <div class="statistics">
    <el-row :gutter="20">
      <!-- 借阅趋势图 -->
      <el-col :span="24">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>借阅趋势（近30天）</span>
              <el-button size="small" @click="loadBorrowTrend">刷新</el-button>
            </div>
          </template>
          <div ref="borrowTrendChart" style="height: 400px"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <!-- 热门图书统计 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>热门图书 TOP 10</span>
              <el-button size="small" @click="loadPopularBooks">刷新</el-button>
            </div>
          </template>
          <div ref="popularBooksChart" style="height: 400px"></div>
        </el-card>
      </el-col>

      <!-- 用户增长趋势 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>用户增长（近30天）</span>
              <el-button size="small" @click="loadUserGrowth">刷新</el-button>
            </div>
          </template>
          <div ref="userGrowthChart" style="height: 400px"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { ElMessage } from 'element-plus'
import dayjs from 'dayjs'

const borrowTrendChart = ref(null)
const popularBooksChart = ref(null)
const userGrowthChart = ref(null)

let borrowChart = null
let popularChart = null
let growthChart = null

// 模拟数据 - 实际应该调用后端API
const loadBorrowTrend = () => {
  const dates = []
  const data = []
  for (let i = 29; i >= 0; i--) {
    dates.push(dayjs().subtract(i, 'day').format('MM-DD'))
    data.push(Math.floor(Math.random() * 50) + 10)
  }

  if (!borrowChart) {
    borrowChart = echarts.init(borrowTrendChart.value)
  }

  const option = {
    title: {
      text: '每日借阅量',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: dates
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: data,
        type: 'line',
        smooth: true,
        itemStyle: {
          color: '#409EFF'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(64, 158, 255, 0.5)' },
            { offset: 1, color: 'rgba(64, 158, 255, 0.1)' }
          ])
        }
      }
    ]
  }

  borrowChart.setOption(option)
}

const loadPopularBooks = () => {
  const books = ['Java编程思想', 'Spring实战', 'Vue.js权威指南', 'Python编程', '数据结构']
  const counts = [45, 38, 32, 28, 25]

  if (!popularChart) {
    popularChart = echarts.init(popularBooksChart.value)
  }

  const option = {
    title: {
      text: '借阅次数',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'value'
    },
    yAxis: {
      type: 'category',
      data: books
    },
    series: [
      {
        data: counts,
        type: 'bar',
        itemStyle: {
          color: '#67C23A'
        },
        label: {
          show: true,
          position: 'right'
        }
      }
    ]
  }

  popularChart.setOption(option)
}

const loadUserGrowth = () => {
  const dates = []
  const data = []
  let total = 100
  for (let i = 29; i >= 0; i--) {
    dates.push(dayjs().subtract(i, 'day').format('MM-DD'))
    total += Math.floor(Math.random() * 5)
    data.push(total)
  }

  if (!growthChart) {
    growthChart = echarts.init(userGrowthChart.value)
  }

  const option = {
    title: {
      text: '累计用户数',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: dates
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: data,
        type: 'line',
        smooth: true,
        itemStyle: {
          color: '#E6A23C'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(230, 162, 60, 0.5)' },
            { offset: 1, color: 'rgba(230, 162, 60, 0.1)' }
          ])
        }
      }
    ]
  }

  growthChart.setOption(option)
}

onMounted(() => {
  loadBorrowTrend()
  loadPopularBooks()
  loadUserGrowth()

  // 响应式调整
  window.addEventListener('resize', () => {
    borrowChart?.resize()
    popularChart?.resize()
    growthChart?.resize()
  })
})

onUnmounted(() => {
  borrowChart?.dispose()
  popularChart?.dispose()
  growthChart?.dispose()
})
</script>

<style scoped>
.statistics {
  padding: 10px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
