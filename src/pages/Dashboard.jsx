import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { keysAPI } from '../api/keys'
import { useAuth } from '../context/AuthContext'
import Loading from '../components/Loading'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'
import {
  Key,
  Plus,
  Trash2,
  RefreshCw,
  Calendar,
  TrendingUp,
  Activity,
  Copy,
  CheckCircle,
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [copiedKey, setCopiedKey] = useState(null)

  // Fetch API keys
  const {
    data: keysData,
    isLoading: keysLoading,
    error: keysError,
  } = useQuery({
    queryKey: ['apiKeys'],
    queryFn: keysAPI.getKeys,
    refetchInterval: 30000, // Refetch every 30 seconds
  })

  // Fetch usage stats
  const {
    data: usageData,
    isLoading: usageLoading,
    error: usageError,
  } = useQuery({
    queryKey: ['usage'],
    queryFn: keysAPI.getUsage,
    refetchInterval: 30000,
  })

  // Create new API key mutation
  const createKeyMutation = useMutation({
    mutationFn: (name) => keysAPI.createKey(name),
    onSuccess: (data) => {
      queryClient.invalidateQueries(['apiKeys'])
      setIsCreateModalOpen(false)
      setNewKeyName('')
      if (data.key) {
        toast.success('API key created successfully!')
        // Auto-copy the new key
        if (data.key) {
          navigator.clipboard.writeText(data.key)
          toast.success('API key copied to clipboard!')
        }
      }
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to create API key')
    },
  })

  // Delete API key mutation
  const deleteKeyMutation = useMutation({
    mutationFn: (keyId) => keysAPI.deleteKey(keyId),
    onSuccess: () => {
      queryClient.invalidateQueries(['apiKeys'])
      toast.success('API key deleted successfully')
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to delete API key')
    },
  })

  const handleCreateKey = () => {
    if (!newKeyName.trim()) {
      toast.error('Please enter a name for the API key')
      return
    }
    createKeyMutation.mutate(newKeyName.trim())
  }

  const handleDeleteKey = (keyId) => {
    if (window.confirm('Are you sure you want to delete this API key? This action cannot be undone.')) {
      deleteKeyMutation.mutate(keyId)
    }
  }

  const handleCopyKey = (keyValue) => {
    navigator.clipboard.writeText(keyValue)
    setCopiedKey(keyValue)
    toast.success('API key copied to clipboard!')
    setTimeout(() => setCopiedKey(null), 2000)
  }

  // Prepare chart data (mock data structure - adjust based on actual API response)
  const chartData = usageData?.daily_usage
    ? Object.entries(usageData.daily_usage).map(([date, count]) => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        requests: count,
      }))
    : []

  const stats = [
    {
      label: 'Total Requests Today',
      value: usageData?.today || 0,
      icon: Activity,
      color: 'text-blue-500',
    },
    {
      label: 'Total Requests This Month',
      value: usageData?.month || 0,
      icon: TrendingUp,
      color: 'text-green-500',
    },
    {
      label: 'Active API Keys',
      value: keysData?.keys?.length || 0,
      icon: Key,
      color: 'text-purple-500',
    },
    {
      label: 'Plan Expires',
      value: user?.plan_expires
        ? new Date(user.plan_expires).toLocaleDateString()
        : 'Never',
      icon: Calendar,
      color: 'text-orange-500',
    },
  ]

  if (keysLoading || usageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.username || user?.email || 'User'}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your API keys and track your usage.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
            )
          })}
        </div>

        {/* API Keys Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">API Keys</h2>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-all"
            >
              <Plus className="h-5 w-5" />
              <span>Generate New Key</span>
            </button>
          </div>

          <div className="p-6">
            {keysError ? (
              <div className="text-center py-8 text-red-600 dark:text-red-400">
                Error loading API keys. Please try again.
              </div>
            ) : !keysData?.keys || keysData.keys.length === 0 ? (
              <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                <Key className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>No API keys yet. Create your first API key to get started.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                        API Key
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                        Created
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {keysData.keys.map((keyItem) => (
                      <tr
                        key={keyItem.id}
                        className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <td className="py-3 px-4 text-gray-900 dark:text-white">
                          {keyItem.name || 'Unnamed Key'}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <code className="text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                              {keyItem.key || keyItem.api_key || '••••••••••••'}
                            </code>
                            <button
                              onClick={() => handleCopyKey(keyItem.key || keyItem.api_key)}
                              className="text-gray-500 hover:text-primary"
                              title="Copy key"
                            >
                              {copiedKey === (keyItem.key || keyItem.api_key) ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400 text-sm">
                          {keyItem.created_at
                            ? new Date(keyItem.created_at).toLocaleDateString()
                            : 'N/A'}
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleDeleteKey(keyItem.id)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                            title="Delete key"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Daily Usage
            </h3>
            {usageError ? (
              <div className="text-center py-8 text-red-600 dark:text-red-400">
                Error loading usage data.
              </div>
            ) : chartData.length === 0 ? (
              <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                No usage data available yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="requests" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Usage Overview
            </h3>
            {usageError ? (
              <div className="text-center py-8 text-red-600 dark:text-red-400">
                Error loading usage data.
              </div>
            ) : chartData.length === 0 ? (
              <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                No usage data available yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="requests" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Plan Management */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Subscription Plan
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Current Plan: <span className="font-semibold">{user?.plan || 'Free'}</span>
              </p>
            </div>
            <div className="flex space-x-4">
              <Link
                to="/plans"
                className="px-4 py-2 bg-secondary text-gray-900 dark:text-white rounded-lg hover:opacity-90 transition-all"
              >
                Upgrade Plan
              </Link>
              <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-all">
                <RefreshCw className="h-4 w-4" />
                <span>Renew Plan</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Create Key Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false)
          setNewKeyName('')
        }}
        title="Generate New API Key"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Key Name
            </label>
            <input
              type="text"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="Enter a name for this key"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-primary focus:border-primary"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleCreateKey()
                }
              }}
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => {
                setIsCreateModalOpen(false)
                setNewKeyName('')
              }}
              className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateKey}
              disabled={createKeyMutation.isPending || !newKeyName.trim()}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createKeyMutation.isPending ? 'Creating...' : 'Create Key'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Dashboard
