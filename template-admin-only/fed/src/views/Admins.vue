<template>
  <div>
    <h3 style="margin-bottom: 20px">管理员管理</h3>

    <el-button type="primary" style="margin-bottom: 16px" @click="showCreate = true">创建管理员</el-button>

    <el-table :data="admins" v-loading="loading" border>
      <el-table-column prop="username" label="用户名" width="120" />
      <el-table-column prop="email" label="邮箱" width="200" />
      <el-table-column prop="role" label="角色" width="120">
        <template #default="{ row }">
          <el-tag>{{ row.role }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="isActive" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.isActive ? 'success' : 'danger'">
            {{ row.isActive ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="lastLoginAt" label="最后登录" width="180">
        <template #default="{ row }">
          {{ row.lastLoginAt ? new Date(row.lastLoginAt).toLocaleString() : '从未' }}
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right" width="120">
        <template #default="{ row }">
          <el-button size="small" :type="row.isActive ? 'danger' : 'success'" @click="toggleActive(row)">
            {{ row.isActive ? '禁用' : '启用' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 创建管理员弹窗 -->
    <el-dialog v-model="showCreate" title="创建管理员" width="450px">
      <el-form :model="createForm" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="createForm.username" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="createForm.password" type="password" show-password />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="createForm.email" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="createForm.role">
            <el-option label="Admin" value="admin" />
            <el-option label="Operator" value="operator" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreate = false">取消</el-button>
        <el-button type="primary" :loading="creating" @click="handleCreate">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import request from '../utils/request'

const admins = ref([])
const loading = ref(false)
const showCreate = ref(false)
const creating = ref(false)
const createForm = ref({ username: '', password: '', email: '', role: 'admin' })

const fetchAdmins = async () => {
  loading.value = true
  try {
    const res = await request.get('/admin/admins')
    admins.value = res.data
  } catch {
    // 错误已在拦截器处理
  } finally {
    loading.value = false
  }
}

const handleCreate = async () => {
  creating.value = true
  try {
    await request.post('/admin/admins', createForm.value)
    ElMessage.success('创建成功')
    showCreate.value = false
    createForm.value = { username: '', password: '', email: '', role: 'admin' }
    fetchAdmins()
  } catch {
    // 错误已在拦截器处理
  } finally {
    creating.value = false
  }
}

const toggleActive = async (row) => {
  try {
    await request.put(`/admin/admins/${row._id}`, { isActive: !row.isActive })
    ElMessage.success('操作成功')
    fetchAdmins()
  } catch {
    // 错误已在拦截器处理
  }
}

onMounted(fetchAdmins)
</script>
