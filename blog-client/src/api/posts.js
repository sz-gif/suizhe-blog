import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

export async function getPosts() {
  const res = await api.get('/posts')
  return res.data
}

export async function getPost(id) {
  const res = await api.get(`/posts/${id}`)
  return res.data
}

export async function createPost(data) {
  const res = await api.post('/posts', data)
  return res.data
}

export async function updatePost(id, data) {
  const res = await api.put(`/posts/${id}`, data)
  return res.data
}

export async function deletePost(id) {
  const res = await api.delete(`/posts/${id}`)
  return res.data
}
