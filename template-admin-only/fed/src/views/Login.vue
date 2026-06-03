<template>
  <div class="login-container">
    <el-card class="login-card">
      <h2>管理后台登录</h2>
      <el-form :model="form" @submit.prevent="handleLogin">
        <el-form-item>
          <el-input v-model="form.username" placeholder="用户名" :prefix-icon="UserIcon" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" placeholder="密码" :prefix-icon="LockIcon" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" style="width: 100%" native-type="submit">
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User as UserIcon, Lock as LockIcon } from '@element-plus/icons-vue'
import request from '../utils/request'

const router = useRouter()
const loading = ref(false)
const form = ref({ username: '', password: '' })

const handleLogin = async () => {
  if (!form.value.username || !form.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  loading.value = true
  try {
    const res = await request.post('/admin/login', form.value)
    localStorage.setItem('admin_token', res.data.accessToken)
    localStorage.setItem('admin_refresh_token', res.data.refreshToken)
    localStorage.setItem('admin_info', JSON.stringify(res.data.admin))
    ElMessage.success('登录成功')
    router.push('/dashboard')
  } catch {
    // 错误已在拦截器处理
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a2e;
}
.login-card {
  width: 400px;
  padding: 24px;
  border-radius: 8px;
  background: #16213e;
  border: 1px solid #2a3a5c;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
h2 {
  text-align: center;
  margin-bottom: 28px;
  color: #e0e0e0;
  font-size: 20px;
}
:deep(.el-input__wrapper) { background: #1a1a2e; border-color: #2a3a5c; }
:deep(.el-input__inner) { color: #e0e0e0; }
:deep(.el-input__prefix .el-icon) { color: #8a9bbd; }
</style>
