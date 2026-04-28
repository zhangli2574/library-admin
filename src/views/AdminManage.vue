<template>
  <div class="admin-manage">
    <el-card>
      <div class="toolbar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增管理员
        </el-button>
        <el-button type="primary" @click="handleRefresh">
          <el-icon><Refresh /></el-icon>
          刷新
        </el-button>
        <el-button 
          type="danger" 
          :disabled="selectedIds.length === 0"
          @click="handleBatchDelete"
        >
          <el-icon><Delete /></el-icon>
          批量删除
        </el-button>
      </div>

      <el-table 
        :data="adminList" 
        border 
        stripe 
        style="width: 100%; margin-top: 20px"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="adminName" label="姓名" min-width="120" />
        <el-table-column prop="adminPhone" label="手机号" width="150" />
        <el-table-column prop="createdAt" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button size="small" type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="margin-top: 20px; justify-content: flex-end"
      />
    </el-card>

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑管理员' : '新增管理员'" width="500px">
      <el-form :model="editForm" :rules="rules" ref="editFormRef" label-width="100px">
        <el-form-item label="姓名" prop="adminName">
          <el-input v-model="editForm.adminName" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="手机号" prop="adminPhone">
          <el-input v-model="editForm.adminPhone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input 
            v-model="editForm.password" 
            type="password" 
            :placeholder="isEdit ? '不修改则留空' : '请输入密码'"
          />
        </el-form-item>
        <el-form-item label="角色" prop="userRole">
          <el-radio-group v-model="editForm.userRole">
            <el-radio :label="1">超级管理员</el-radio>
            <el-radio :label="2">普通管理员</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAdminList, createAdmin, updateAdmin, deleteAdmin, batchDeleteAdmins } from '@/api/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'

const adminList = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const dialogVisible = ref(false)
const isEdit = ref(false)
const selectedIds = ref([])
const editFormRef = ref(null)

const editForm = ref({
  id: null,
  adminName: '',
  adminPhone: '',
  password: '',
  userRole: 2
})

const rules = {
  adminName: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  adminPhone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ],
  userRole: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ]
}

const formatDate = (date) => {
  return date ? dayjs(date).format('YYYY-MM-DD HH:mm:ss') : '-'
}

const loadAdmins = async () => {
  try {
    const res = await getAdminList({
      page: currentPage.value - 1,
      size: pageSize.value
    })
    adminList.value = res.content || []
    total.value = res.totalElements || 0
  } catch (error) {
    ElMessage.error('加载失败')
  }
}

const handleRefresh = () => {
  loadAdmins()
  ElMessage.success('刷新成功')
}

const handleAdd = () => {
  isEdit.value = false
  editForm.value = {
    id: null,
    adminName: '',
    adminPhone: '',
    password: '',
    userRole: 2
  }
  // 新增时密码必填
  rules.password[0].required = true
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  editForm.value = {
    id: row.id,
    adminName: row.adminName,
    adminPhone: row.adminPhone,
    password: '',
    // 确保赋值是数字类型，如果为空则默认为 2
    userRole: Number(row.userRole) || 2
  }
  // 编辑时密码非必填
  rules.password[0].required = false
  dialogVisible.value = true
}

const submitForm = async () => {
  if (!editFormRef.value) return
  
  await editFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (isEdit.value) {
          await updateAdmin(editForm.value.id, editForm.value)
          ElMessage.success('更新成功')
        } else {
          await createAdmin(editForm.value)
          ElMessage.success('创建成功')
        }
        dialogVisible.value = false
        loadAdmins()
      } catch (error) {
        ElMessage.error(isEdit.value ? '更新失败' : '创建失败')
      }
    }
  })
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除该管理员吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteAdmin(id)
      ElMessage.success('删除成功')
      loadAdmins()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

const handleSelectionChange = (selection) => {
  selectedIds.value = selection.map(item => item.id)
}

const handleBatchDelete = () => {
  ElMessageBox.confirm(`确定要删除选中的 ${selectedIds.value.length} 个管理员吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await batchDeleteAdmins(selectedIds.value)
      ElMessage.success('批量删除成功')
      loadAdmins()
    } catch (error) {
      ElMessage.error('批量删除失败')
    }
  })
}

const handleSizeChange = () => {
  loadAdmins()
}

const handleCurrentChange = () => {
  loadAdmins()
}

onMounted(() => {
  loadAdmins()
})
</script>

<style scoped>
.toolbar {
  display: flex;
  gap: 10px;
}
</style>
