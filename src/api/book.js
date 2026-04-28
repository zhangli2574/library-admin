import request from '@/utils/request'

// 查询图书列表
export function getBookList(params) {
  return request({
    url: '/books',
    method: 'get',
    params
  })
}

// 创建图书
export function createBook(data) {
  return request({
    url: '/books',
    method: 'post',
    data
  })
}

// 更新图书
export function updateBook(id, data) {
  return request({
    url: `/books/${id}`,
    method: 'put',
    data
  })
}

// 删除图书
export function deleteBook(id) {
  return request({
    url: `/books/${id}`,
    method: 'delete'
  })
}

// 批量删除图书
export function batchDeleteBooks(ids) {
  return request({
    url: '/books/batch',
    method: 'delete',
    data: ids
  })
}

// 导出图书 Excel
export function exportBooks() {
  return request({
    url: '/books/export',
    method: 'get',
    responseType: 'blob'
  })
}
