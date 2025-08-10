<template>
  <div class="card-form-container">
    <el-card style="width: 500px" shadow="always" class="form-card">
      <h1 style="font-size: 24px">欢迎登录管理系统</h1>
      <el-form ref="ruleFormRef" :model="formData" :rules="rules" :size="size">
        <el-form-item prop="username" class="input-box">
          <el-input v-model="formData.username" :prefix-icon="User" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item prop="password" class="input-box">
          <el-input v-model="formData.password" type="password" :prefix-icon="Lock" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm" style="width: 100%"> 登录 </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import { userLogin } from '@/api/getData.js'
  import { User, Lock } from '@element-plus/icons-vue'
  import { ElMessage } from 'element-plus'
  import { setStorage } from '@/utils/localStorage.js'
  import router from '@/router/index.js'

  const ruleFormRef = ref(null)
  const size = ref('large')
  const formData = ref({
    username: '',
    password: '',
  })

  const rules = {
    username: [
      {
        required: true,
        message: '用户名不可为空！',
        trigger: 'blur',
      },
    ],
    password: [
      {
        required: true,
        message: '密码不可为空！',
        trigger: 'blur',
      },
    ],
  }

  const submitForm = () => {
    ruleFormRef.value.validate(async (valid) => {
      if (valid) {
        userLogin(formData.value).then((res) => {
          if (res !== -1) {
            console.log(res)
            ElMessage({
              message: '登录成功',
              type: 'success',
            })
            setStorage('Token', res.data.token)
            setStorage('userInfo', JSON.stringify(res.data))
            router.push('/home')
          }
        })
      }
    })
  }
</script>

<style scoped>
  .card-form-container {
    display: flex;
    justify-content: center;
    padding-top: 100px;
  }

  .form-card {
    width: 100%;
    max-width: 400px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transition: box-shadow 0.3s ease;
    text-align: center;
  }

  h1 {
    margin-bottom: 20px;
    color: #444;
  }
</style>
