<template>
  <div>
    <h3 style="margin-bottom: 20px">仪表盘</h3>
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card shadow="hover">
          <el-statistic title="管理员总数" :value="stats.totalAdmins" />
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <el-statistic title="启用中" :value="stats.activeAdmins" />
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <el-statistic title="已禁用" :value="stats.inactiveAdmins" />
        </el-card>
      </el-col>
    </el-row>
    <el-card shadow="hover" style="margin-top: 24px">
      <template #header>系统信息</template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="当前用户">{{ adminInfo?.username }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ adminInfo?.role }}</el-descriptions-item>
        <el-descriptions-item label="登录时间">{{ new Date().toLocaleString() }}</el-descriptions-item>
        <el-descriptions-item label="系统状态">
          <el-tag type="success">正常运行</el-tag>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'

const adminInfo = JSON.parse(localStorage.getItem('admin_info') || '{}')
const stats = ref({ totalAdmins: 0, activeAdmins: 0, inactiveAdmins: 0 })

onMounted(async () => {
  try {
    const res = await request.get('/admin/admins')
    const admins = res.data
    stats.value.totalAdmins = admins.length
    stats.value.activeAdmins = admins.filter(a => a.isActive).length
    stats.value.inactiveAdmins = admins.filter(a => !a.isActive).length
  } catch {
    // 非 super_admin 可能无权限，静默处理
  }
})
</script>
