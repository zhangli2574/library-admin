import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { adminLogin } from '@/api/admin'
import router from '@/router'

export const useAdminStore = defineStore('admin', () => {
  const token = ref(localStorage.getItem('admin_token') || '')
  const adminInfo = ref(JSON.parse(localStorage.getItem('admin_info') || 'null'))

  const userRole = computed(() => adminInfo.value?.userRole || 2)
  const isSuperAdmin = computed(() => userRole.value === 1)

  // 登录
  async function login(loginForm) {
    try {
      const res = await adminLogin(loginForm)
      token.value = res.token
      adminInfo.value = {
        adminId: res.adminId,
        adminName: res.adminName,
        adminPhone: res.adminPhone,
        userRole: res.userRole
      }
      
      localStorage.setItem('admin_token', res.token)
      localStorage.setItem('admin_info', JSON.stringify(adminInfo.value))
      
      return true
    } catch (error) {
      return false
    }
  }

  // 登出
  function logout() {
    token.value = ''
    adminInfo.value = null
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_info')
    router.push('/login')
  }

  return {
    token,
    adminInfo,
    userRole,
    isSuperAdmin,
    login,
    logout
  }
})
