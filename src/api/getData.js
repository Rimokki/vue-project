import request from '@/utils/request.js'
export const getStudentById = (data) => {
  return request({
    url: `/student/${data}`,
    method: 'get',
  })
}

export const userLogin = (data) => {
  return request({
    url: '/login',
    method: 'post',
    data,
  })
}

export const userLogout = () => {
  return request({
    url: '/logout',
  })
}

export const getMainPageCountData = () => {
  return request({
    url: '/data/getMainPageCountData',
    method: 'get',
  })
}

export const getGradeStudentCountData = () => {
  return request({
    url: '/data/getGradeStudentCountData',
    method: 'get',
  })
}

export const listStudentByConditionPage = (data) => {
  return request({
    url: '/student/listStudentByConditionPage',
    method: 'post',
    data,
  })
}

export const getGradeAll = () => {
  return request({
    url: '/grade/all',
    method: 'get',
  })
}

export const saveStudent = (data) => {
  return request({
    url: '/student/save',
    method: 'post',
    data,
  })
}

export const updateStudent = (data) => {
  return request({
    url: '/student/update',
    method: 'post',
    data,
  })
}

export const deleteStudent = (data) => {
  return request({
    url: `/student/remove/${data}`,
    method: 'delete',
  })
}
