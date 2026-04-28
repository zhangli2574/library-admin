import { createRouter, createWebHistory } from 'vue-router'
import { useAdminStore } from '@/store/admin'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: () => import('@/views/Dashboard.vue'),
    redirect: '/books',
    meta: { requiresAuth: true },
    children: [
      {
        path: '/books',
        name: 'Books',
        component: () => import('@/views/BookManage.vue'),
        meta: { title: '图书管理' }
      },
      {
        path: '/users',
        name: 'Users',
        component: () => import('@/views/UserManage.vue'),
        meta: { title: '用户管理' }
      },
      {
        path: '/admins',
        name: 'Admins',
        component: () => import('@/views/AdminManage.vue'),
        meta: { title: '管理员管理', requiresSuperAdmin: true }
      },
      {
        path: '/statistics',
        name: 'Statistics',
        component: () => import('@/views/Statistics.vue'),
        meta: { title: '数据统计' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const adminStore = useAdminStore()
  
  if (to.meta.requiresAuth && !adminStore.token) {
    next('/login')
  } else if (to.meta.requiresSuperAdmin && !adminStore.isSuperAdmin) {
    next('/books')
  } else {
    next()
  }
})

export default router
