<template>
  <div class="book-manage">
    <el-card>
      <div class="toolbar">
        <el-button v-if="adminStore.isSuperAdmin" type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增图书
        </el-button>
        <el-button type="primary" @click="handleRefresh">
          <el-icon><Refresh /></el-icon>
          刷新
        </el-button>
        <el-button 
          v-if="adminStore.isSuperAdmin"
          type="danger" 
          :disabled="selectedIds.length === 0"
          @click="handleBatchDelete"
        >
          <el-icon><Delete /></el-icon>
          批量删除
        </el-button>
        <el-button v-if="adminStore.isSuperAdmin" type="success" @click="handleExport">
          <el-icon><Download /></el-icon>
          导出Excel
        </el-button>
      </div>

      <el-table 
        :data="bookList" 
        border 
        stripe 
        style="width: 100%; margin-top: 20px"
        @selection-change="handleSelectionChange"
      >
        <el-table-column v-if="adminStore.isSuperAdmin" type="selection" width="55" />
        <el-table-column prop="title" label="书名" min-width="150" />
        <el-table-column prop="author" label="作者" min-width="120" />
        <el-table-column prop="createdAt" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="更新时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.updatedAt) }}
          </template>
        </el-table-column>
        <el-table-column prop="isBorrowed" label="是否借阅" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isBorrowed ? 'danger' : 'success'">
              {{ row.isBorrowed ? '已借阅' : '未借阅' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="adminStore.isSuperAdmin" label="操作" width="200" fixed="right">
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
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑图书' : '新增图书'" width="500px">
      <el-form :model="editForm" :rules="rules" ref="editFormRef" label-width="80px">
        <el-form-item label="书名" prop="title">
          <el-input v-model="editForm.title" placeholder="请输入书名" />
        </el-form-item>
        <el-form-item label="作者" prop="author">
          <el-input v-model="editForm.author" placeholder="请输入作者" />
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
import { getBookList, createBook, updateBook, deleteBook, batchDeleteBooks } from '@/api/book'
import { useAdminStore } from '@/store/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'

const adminStore = useAdminStore()
const bookList = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const dialogVisible = ref(false)
const isEdit = ref(false)
const selectedIds = ref([])
const editFormRef = ref(null)

const editForm = ref({
  id: null,
  title: '',
  author: ''
})

const rules = {
  title: [
    { required: true, message: '请输入书名', trigger: 'blur' }
  ],
  author: [
    { required: true, message: '请输入作者', trigger: 'blur' }
  ]
}

const formatDate = (date) => {
  return date ? dayjs(date).format('YYYY-MM-DD HH:mm:ss') : '-'
}

const loadBooks = async () => {
  try {
    const res = await getBookList({
      page: currentPage.value - 1,
      size: pageSize.value
    })
    bookList.value = res.content || []
    total.value = res.totalElements || 0
  } catch (error) {
    ElMessage.error('加载失败')
  }
}

const handleRefresh = () => {
  loadBooks()
  ElMessage.success('刷新成功')
}

const handleExport = () => {
  ElMessage.info('导出功能待后端实现')
}

const handleAdd = () => {
  isEdit.value = false
  editForm.value = {
    id: null,
    title: '',
    author: ''
  }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  editForm.value = {
    id: row.id,
    title: row.title,
    author: row.author
  }
  dialogVisible.value = true
}

const submitForm = async () => {
  if (!editFormRef.value) return
  
  await editFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (isEdit.value) {
          await updateBook(editForm.value.id, editForm.value)
          ElMessage.success('更新成功')
        } else {
          await createBook(editForm.value)
          ElMessage.success('创建成功')
        }
        dialogVisible.value = false
        loadBooks()
      } catch (error) {
        ElMessage.error(isEdit.value ? '更新失败' : '创建失败')
      }
    }
  })
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除该图书吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteBook(id)
      ElMessage.success('删除成功')
      loadBooks()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

const handleSelectionChange = (selection) => {
  selectedIds.value = selection.map(item => item.id)
}

const handleBatchDelete = () => {
  ElMessageBox.confirm(`确定要删除选中的 ${selectedIds.value.length} 本图书吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await batchDeleteBooks(selectedIds.value)
      ElMessage.success('批量删除成功')
      loadBooks()
    } catch (error) {
      ElMessage.error('批量删除失败')
    }
  })
}

const handleSizeChange = () => {
  loadBooks()
}

const handleCurrentChange = () => {
  loadBooks()
}

onMounted(() => {
  loadBooks()
})
</script>

<style scoped>
.toolbar {
  display: flex;
  gap: 10px;
}
</style>
