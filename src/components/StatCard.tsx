import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  change: string
  changeType: 'increase' | 'decrease'
  icon: LucideIcon
  color: 'primary' | 'danger' | 'warning' | 'success'
}

const StatCard = ({ title, value, change, changeType, icon: Icon, color }: StatCardProps) => {
  const colorClasses = {
    primary: {
      bg: 'bg-primary-50',
      icon: 'text-primary-600',
      change: changeType === 'increase' ? 'text-danger-600' : 'text-success-600',
    },
    danger: {
      bg: 'bg-danger-50',
      icon: 'text-danger-600',
      change: changeType === 'increase' ? 'text-danger-600' : 'text-success-600',
    },
    warning: {
      bg: 'bg-warning-50',
      icon: 'text-warning-600',
      change: changeType === 'increase' ? 'text-danger-600' : 'text-success-600',
    },
    success: {
      bg: 'bg-success-50',
      icon: 'text-success-600',
      change: changeType === 'increase' ? 'text-danger-600' : 'text-success-600',
    },
  }

  const classes = colorClasses[color]

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${classes.bg} rounded-lg flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${classes.icon}`} />
        </div>
        <span
          className={`text-sm font-medium ${
            changeType === 'increase' ? 'text-danger-600' : 'text-success-600'
          }`}
        >
          {change}
        </span>
      </div>
      <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  )
}

export default StatCard
