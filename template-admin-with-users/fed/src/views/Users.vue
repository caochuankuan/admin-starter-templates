<template>
  <div>
    <h3 style="margin-bottom: 20px">用户管理</h3>

    <!-- 搜索栏 + 新增按钮 -->
    <el-row :gutter="12" style="margin-bottom: 16px">
      <el-col :span="6">
        <el-input v-model="search" placeholder="搜索用户名/邮箱" clearable @clear="fetchUsers" @keyup.enter="fetchUsers" />
      </el-col>
      <el-col :span="4">
        <el-select v-model="statusFilter" placeholder="状态筛选" clearable @change="fetchUsers">
          <el-option label="活跃" value="active" />
          <el-option label="未激活" value="inactive" />
          <el-option label="封禁" value="banned" />
        </el-select>
      </el-col>
      <el-col :span="2">
        <el-button type="primary" @click="fetchUsers">搜索</el-button>
      </el-col>
      <el-col :span="2">
        <el-button type="success" @click="showCreate = true">新增</el-button>
      </el-col>
    </el-row>

    <!-- 表格 -->
    <el-table :data="users" v-loading="loading" border>
      <el-table-column prop="username" label="用户名" width="120" />
      <el-table-column prop="email" label="邮箱" width="200" />
      <el-table-column prop="nickname" label="昵称" width="120" />
      <el-table-column prop="phone" label="手机号" width="140" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="statusTag(row.status)">{{ statusLabel(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="注册时间" width="180">
        <template #default="{ row }">
          {{ new Date(row.createdAt).toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right" width="200">
        <template #default="{ row }">
          <el-button size="small" @click="openEdit(row)">编辑</el-button>
          <el-button size="small" @click="changeStatus(row)" :type="row.status === 'banned' ? 'success' : 'warning'">
            {{ row.status === 'banned' ? '解封' : '封禁' }}
          </el-button>
          <el-button size="small" type="danger" @click="deleteUser(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      style="margin-top: 16px; justify-content: flex-end"
      v-model:current-page="page"
      :page-size="10"
      :total="total"
      layout="total, prev, pager, next"
      @current-change="fetchUsers"
    />

    <!-- 新增用户弹窗 -->
    <el-dialog v-model="showCreate" title="新增用户" width="450px">
      <el-form :model="createForm" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="createForm.username" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="createForm.email" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="createForm.password" type="password" show-password />
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="createForm.nickname" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="createForm.phone" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreate = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleCreate">确定</el-button>
      </template>
    </el-dialog>

    <!-- 编辑用户弹窗 -->
    <el-dialog v-model="showEdit" title="编辑用户" width="450px">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="邮箱">
          <el-input v-model="editForm.email" />
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="editForm.nickname" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="editForm.phone" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="editForm.status">
            <el-option label="活跃" value="active" />
            <el-option label="未激活" value="inactive" />
            <el-option label="封禁" value="banned" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showEdit = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleEdit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import request from '../utils/request'

const users = ref([])
const loading = ref(false)
const submitting = ref(false)
const search = ref('')
const statusFilter = ref('')
const page = ref(1)
const total = ref(0)
const showCreate = ref(false)
const showEdit = ref(false)
const editingId = ref('')

const createForm = ref({ username: '', email: '', password: '', nickname: '', phone: '' })
const editForm = ref({ email: '', nickname: '', phone: '', status: 'active' })

const statusTag = (status) => ({ active: 'success', inactive: 'info', banned: 'danger' }[status] || 'info')
const statusLabel = (status) => ({ active: '活跃', inactive: '未激活', banned: '封禁' }[status] || status)

const fetchUsers = async () => {
  loading.value = true
  try {
    const params = { page: page.value, limit: 10 }
    if (search.value) params.search = search.value
    if (statusFilter.value) params.status = statusFilter.value
    const res = await request.get('/admin/users', { params })
    users.value = res.data
    total.value = res.pagination.totalItems
  } catch {
    // 错误已在拦截器处理
  } finally {
    loading.value = false
  }
}

const handleCreate = async () => {
  submitting.value = true
  try {
    await request.post('/admin/users', createForm.value)
    ElMessage.success('创建成功')
    showCreate.value = false
    createForm.value = { username: '', email: '', password: '', nickname: '', phone: '' }
    fetchUsers()
  } catch {
    // 错误已在拦截器处理
  } finally {
    submitting.value = false
  }
}

const openEdit = (row) => {
  editingId.value = row._id
  editForm.value = { email: row.email, nickname: row.nickname || '', phone: row.phone || '', status: row.status }
  showEdit.value = true
}

const handleEdit = async () => {
  submitting.value = true
  try {
    await request.put(`/admin/users/${editingId.value}`, editForm.value)
    ElMessage.success('更新成功')
    showEdit.value = false
    fetchUsers()
  } catch {
    // 错误已在拦截器处理
  } finally {
    submitting.value = false
  }
}

const changeStatus = async (row) => {
  const newStatus = row.status === 'banned' ? 'active' : 'banned'
  try {
    await request.put(`/admin/users/${row._id}`, { status: newStatus })
    ElMessage.success('状态更新成功')
    fetchUsers()
  } catch {
    // 错误已在拦截器处理
  }
}

const deleteUser = async (row) => {
  try {
    await ElMessageBox.confirm(`确定删除用户 ${row.username}？此操作不可恢复`, '提示', { type: 'warning' })
    await request.delete(`/admin/users/${row._id}`)
    ElMessage.success('删除成功')
    fetchUsers()
  } catch {
    // 取消或错误
  }
}

onMounted(fetchUsers)
</script>
