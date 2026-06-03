<template>
  <div>
    <h3 style="margin-bottom: 20px">数据概览</h3>
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="用户总数" :value="stats.totalUsers" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="活跃用户" :value="stats.activeUsers" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="封禁用户" :value="stats.bannedUsers" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="管理员数" :value="stats.totalAdmins" />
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
const stats = ref({ totalUsers: 0, activeUsers: 0, bannedUsers: 0, totalAdmins: 0 })

onMounted(async () => {
  try {
    // 获取用户统计
    const usersRes = await request.get('/admin/users', { params: { limit: 1 } })
    stats.value.totalUsers = usersRes.pagination?.totalItems || 0

    const activeRes = await request.get('/admin/users', { params: { status: 'active', limit: 1 } })
    stats.value.activeUsers = activeRes.pagination?.totalItems || 0

    const bannedRes = await request.get('/admin/users', { params: { status: 'banned', limit: 1 } })
    stats.value.bannedUsers = bannedRes.pagination?.totalItems || 0
  } catch {
    // 静默处理
  }

  try {
    const adminsRes = await request.get('/admin/admins')
    stats.value.totalAdmins = adminsRes.data?.length || 0
  } catch {
    // 非 super_admin 无权限
  }
})
</script>
