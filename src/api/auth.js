import apiClient from './client'

export const authAPI = {
  login: async (email, password) => {
    const response = await apiClient.post('/v1/auth/login', {
      email,
      password,
    })
    return response.data
  },

  signup: async (username, email, password, planId) => {
    const response = await apiClient.post('/v1/auth/signup', {
      username,
      email,
      password,
      plan_id: planId,
    })
    return response.data
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  getCurrentUser: async () => {
    const response = await apiClient.get('/v1/auth/me')
    return response.data
  },
}
