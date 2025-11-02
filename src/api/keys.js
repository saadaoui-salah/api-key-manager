import apiClient from './client'

export const keysAPI = {
  getKeys: async () => {
    const response = await apiClient.get('/v1/admin/keys')
    return response.data
  },

  createKey: async (name) => {
    const response = await apiClient.post('/v1/admin/keys', { name })
    return response.data
  },

  deleteKey: async (keyId) => {
    const response = await apiClient.delete(`/v1/admin/keys/${keyId}`)
    return response.data
  },

  getUsage: async () => {
    const response = await apiClient.get('/v1/reverse')
    return response.data
  },

  getPlans: async () => {
    const response = await apiClient.get('/v1/plans')
    return response.data
  },
}
