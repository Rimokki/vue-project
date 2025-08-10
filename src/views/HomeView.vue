<script setup>
  import { getStudentById } from '@/api/getData.js'
  import { onMounted, ref } from 'vue'
  import { getStorage, delStorage } from '@/utils/localStorage'
  import { userLogout } from '@/api/getData.js'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import router from '@/router'

  const activeIndex = ref('/main')
  const handleSelect = (key, keypath) => {
    console.log(key, keypath)
  }
  const studentData = ref({})
  const userInfo = ref({
    user: [],
    menus: [],
  })

  const getStudent = () => {
    getStudentById(100001).then((res) => {
      studentData.value = res.data
    })
  }

  const getUserInfo = () => {
    let userData = JSON.parse(getStorage('userInfo'))
    if (!userData) return
    userInfo.value.user = userData.user
    userInfo.value.menus = userData.menus
  }

  const logout = () => {
    ElMessageBox.confirm('您是否要退出登录？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        userLogout().then((res) => {
          if (res && res !== -1) {
            ElMessage({
              type: 'success',
              message: '退出登录成功',
            })
            delStorage('userInfo')
            delStorage('token')
            router.push('/')
          }
        })
      })
      .catch(() => {
        ElMessage({
          type: 'info',
          message: '操作取消',
        })
      })
  }

  onMounted(() => {
    getStudent()
    getUserInfo()
    router.push('/main')
  })
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header class="home-header">
        <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" router @select="handleSelect">
          <el-menu-item>
            <div class="system-title">学生后台管理系统</div>
          </el-menu-item>
          <el-menu-item :index="item.path" v-for="item in userInfo.menus" :key="item.menuId">
            <el-icon v-if="item.icon" :size="20">
              <component :is="item.icon" style="margin-right: 8px" />
            </el-icon>
            {{ item.title }}
          </el-menu-item>
          <div class="flex-grow"></div>
          <el-menu-item>
            <div class="welcome">您好，{{ userInfo.user.username }}</div>
          </el-menu-item>
          <el-menu-item @click="logout">退出登录</el-menu-item>
        </el-menu>
      </el-header>
      <el-main class="home-main">
        <router-view></router-view>
      </el-main>
    </el-container>
  </div>
</template>

<style scoped>
  .home-header {
    position: fixed;
    width: 100%;
    padding: 0;
    z-index: 999;
  }

  .home-main {
    padding-top: 60px;
    background-color: #f5f5f5;
  }

  .el-menu-demo {
    font-weight: bold;
  }

  .system-title {
    margin: 0 10px;
    line-height: 60px;
    line-height: 100%;
    font-size: 20px;
    font-weight: bold;
    color: rgb(48, 49, 51);
  }

  .flex-grow {
    flex-grow: 1;
  }
</style>
