<template>
  <div class="main-main">
    <div class="main-header">
      <div class="main-count-item">
        <div class="main-count-icon">
          <el-icon>
            <User />
          </el-icon>
        </div>
        <div class="main-count-content">
          <div class="main-count-title">用户总数</div>
          <div class="main-count-number">{{ mainPageData.userCount }}</div>
        </div>
      </div>
      <div class="main-count-item">
        <div class="main-count-icon">
          <el-icon>
            <School />
          </el-icon>
        </div>
        <div class="main-count-content">
          <div class="main-count-title">学生总数</div>
          <div class="main-count-number">{{ mainPageData.studentCount }}</div>
        </div>
      </div>
      <div class="main-count-item">
        <div class="main-count-icon">
          <el-icon>
            <Collection />
          </el-icon>
        </div>
        <div class="main-count-content">
          <div class="main-count-title">课程总数</div>
          <div class="main-count-number">{{ mainPageData.courseCount }}</div>
        </div>
      </div>
      <div class="main-count-item">
        <div class="main-count-icon">
          <el-icon>
            <DataLine />
          </el-icon>
        </div>
        <div class="main-count-content">
          <div class="main-count-title">考试人次</div>
          <div class="main-count-number">{{ mainPageData.scoreCount }}</div>
        </div>
      </div>
    </div>
    <div class="main-charts">
      <el-card class="box-card">
        <div class="card-content" id="echarts"></div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
  import { getGradeStudentCountData, getMainPageCountData } from '@/api/getData'
  import { ref, onMounted } from 'vue'
  import * as echarts from 'echarts'

  const mainPageData = ref({
    userCount: 0,
    studentCount: 0,
    courseCount: 0,
    scoreCount: 0,
  })

  const getDataCount = () => {
    getMainPageCountData().then((res) => {
      if (res && res !== -1) {
        mainPageData.value.userCount = res.data.userTotal
        mainPageData.value.studentCount = res.data.studentTotal
        mainPageData.value.courseCount = res.data.courseTotal
        mainPageData.value.scoreCount = res.data.scoreTotal
      }
    })
  }

  const myChart = ref(null)
  const option = ref({
    title: {
      text: '年级学生统计表',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    series: [
      {
        name: '年级人数',
        type: 'pie',
        radius: '50%',
        data: [],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  })

  const renderEcharts = () => {
    getGradeStudentCountData().then((res) => {
      if (res && res !== -1) {
        option.value.series[0].data = res.data.map(item => ({
          value: item.number,
          name: item.name
        }))
        myChart.value.setOption(option.value)
      }
    })
    myChart.value = echarts.init(document.getElementById('echarts'))
    option.value && myChart.value.setOption(option.value);
  }

  onMounted(() => {
    getDataCount()
    renderEcharts()
  })
</script>

<style scoped>
  .main-main {
    min-height: calc(100vh - 60px);
    background-color: #f5f5f5;
  }

  .main-header {
    display: flex;
    justify-content: space-evenly;
    padding: 20px 0;
    background-color: #f5f5f5;
  }

  .main-count-item {
    padding: 20px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 23%;
    background-color: #fff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    border-radius: 12px;
    color: #999;
  }

  .main-count-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 60px;
    height: 60px;
    transition: all 0.5s;
    border-radius: 12px;
    color: skyblue
  }

  .el-icon {
    font-size: 50px;
  }

  .main-count-icon:hover {
    color: #fff;
    background-color: skyblue;
  }

  .main-count-content {
    font-weight: bold;
    font-size: 18px;
  }

  .main-count-number {
    color: #666;
    text-align: center
  }

  .main-charts {
    padding: 10px 30px;
  }

  .main-charts {
    display: flex;
    justify-content: space-between;
  }

  .box-card {
    display: flex;
    justify-content: center;
    width: 500px;
    height: 400px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .card-content {
    width: 500px;
    height: 400px;
  }
</style>