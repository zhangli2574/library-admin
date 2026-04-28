import request from '@/utils/request'

// 查询用户列表
export function getUserList() {
  return request({
    url: '/users',
    method: 'get'
  })
}

// 创建用户
export function createUser(data) {
  return request({
    url: '/users',
    method: 'post',
    data
  })
}

// 更新用户
export function updateUser(id, data) {
  return request({
    url: `/users/${id}`,
    method: 'put',
    data
  })
}

// 删除用户
export function deleteUser(id) {
  return request({
    url: `/users/${id}`,
    method: 'delete'
  })
}

// 批量删除用户
export function batchDeleteUsers(ids) {
  return request({
    url: '/users/batch',
    method: 'delete',
    data: ids
  })
}

// 导出用户 Excel
export function exportUsers() {
  return request({
    url: '/users/export',
    method: 'get',
    responseType: 'blob'
  })
}
