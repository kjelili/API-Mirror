import { Eye, Clock, ExternalLink } from 'lucide-react'

interface ShadowAPI {
  endpoint: string
  method: string
  status: 'critical' | 'high' | 'medium' | 'low'
  auth: string
  firstSeen: string
  lastCall: string
  externalCalls: number
}

const mockData: ShadowAPI[] = [
  {
    endpoint: '/api/internal/debug/resetUser',
    method: 'POST',
    status: 'critical',
    auth: 'None',
    firstSeen: '14 months ago',
    lastCall: 'Never',
    externalCalls: 1247,
  },
  {
    endpoint: '/api/v1/admin/exportData',
    method: 'GET',
    status: 'high',
    auth: 'API Key',
    firstSeen: '8 months ago',
    lastCall: '2 days ago',
    externalCalls: 342,
  },
  {
    endpoint: '/api/legacy/users/{id}/delete',
    method: 'DELETE',
    status: 'high',
    auth: 'OAuth',
    firstSeen: '6 months ago',
    lastCall: '1 week ago',
    externalCalls: 89,
  },
  {
    endpoint: '/api/test/loadSimulator',
    method: 'POST',
    status: 'medium',
    auth: 'None',
    firstSeen: '3 months ago',
    lastCall: '1 month ago',
    externalCalls: 156,
  },
  {
    endpoint: '/api/internal/metrics/raw',
    method: 'GET',
    status: 'low',
    auth: 'Internal IP',
    firstSeen: '2 months ago',
    lastCall: '3 days ago',
    externalCalls: 12,
  },
]

const statusColors = {
  critical: 'bg-danger-100 text-danger-800 border-danger-200',
  high: 'bg-warning-100 text-warning-800 border-warning-200',
  medium: 'bg-primary-100 text-primary-800 border-primary-200',
  low: 'bg-gray-100 text-gray-800 border-gray-200',
}

const methodColors = {
  GET: 'bg-blue-100 text-blue-800',
  POST: 'bg-green-100 text-green-800',
  DELETE: 'bg-red-100 text-red-800',
  PUT: 'bg-yellow-100 text-yellow-800',
  PATCH: 'bg-purple-100 text-purple-800',
}

const ShadowAPITable = () => {
  return (
    <div className="overflow-x-auto">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
              <Eye className="w-5 h-5 text-primary-600" />
              <span>Shadow APIs</span>
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Undocumented endpoints detected in production traffic
            </p>
          </div>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
            Export Report
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Endpoint
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Method
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Auth
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                First Seen
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                External Calls (24h)
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mockData.map((api, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono text-gray-900">{api.endpoint}</code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      methodColors[api.method as keyof typeof methodColors] || 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {api.method}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      statusColors[api.status]
                    }`}
                  >
                    {api.status.charAt(0).toUpperCase() + api.status.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {api.auth}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{api.firstSeen}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-semibold text-gray-900">{api.externalCalls.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1">
                    <span>View Details</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing <span className="font-medium">1-5</span> of <span className="font-medium">47</span> shadow APIs
        </p>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
            Previous
          </button>
          <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default ShadowAPITable
