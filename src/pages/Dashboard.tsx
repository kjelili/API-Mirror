import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Shield, Menu, X, Search, Filter, AlertTriangle, 
  Activity, Eye
} from 'lucide-react'
import StatCard from '../components/StatCard'
import ShadowAPITable from '../components/ShadowAPITable'
import ZombieAPITable from '../components/ZombieAPITable'
import RiskChart from '../components/RiskChart'
import TrafficChart from '../components/TrafficChart'

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'shadow' | 'zombie' | 'drift'>('shadow')

  const stats = [
    {
      title: 'Shadow APIs Detected',
      value: '47',
      change: '+12',
      changeType: 'increase' as const,
      icon: Eye,
      color: 'danger' as const,
    },
    {
      title: 'Zombie APIs Found',
      value: '23',
      change: '-5',
      changeType: 'decrease' as const,
      icon: AlertTriangle,
      color: 'warning' as const,
    },
    {
      title: 'API Drift Events',
      value: '8',
      change: '+3',
      changeType: 'increase' as const,
      icon: Activity,
      color: 'primary' as const,
    },
    {
      title: 'Risk Score',
      value: '7.2',
      change: '-0.8',
      changeType: 'decrease' as const,
      icon: Shield,
      color: 'success' as const,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle sidebar"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">API-Mirror</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 bg-gray-100 rounded-lg px-4 py-2">
                <Search className="w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search APIs..."
                  className="bg-transparent border-none outline-none text-sm w-64"
                />
              </div>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static inset-y-0 left-0 z-30
            w-64 bg-white border-r border-gray-200
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            pt-16 lg:pt-0
          `}
        >
          <nav className="p-4 space-y-2">
            {[
              { id: 'shadow', label: 'Shadow APIs', icon: Eye },
              { id: 'zombie', label: 'Zombie APIs', icon: AlertTriangle },
              { id: 'drift', label: 'API Drift', icon: Activity },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as 'shadow' | 'zombie' | 'drift')
                  setSidebarOpen(false)
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg
                  transition-colors text-left
                  ${
                    activeTab === item.id
                      ? 'bg-primary-50 text-primary-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">
                Monitor and detect shadow APIs, zombie endpoints, and API drift in real-time
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <StatCard {...stat} />
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Risk Score Trend</h2>
                <RiskChart />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Traffic Overview</h2>
                <TrafficChart />
              </motion.div>
            </div>

            {/* Tables */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              {activeTab === 'shadow' && <ShadowAPITable />}
              {activeTab === 'zombie' && <ZombieAPITable />}
              {activeTab === 'drift' && (
                <div className="p-8 text-center text-gray-500">
                  <Activity className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p>API Drift detection coming soon...</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
