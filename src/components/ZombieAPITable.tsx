import { AlertTriangle, Calendar, Zap } from 'lucide-react'

interface ZombieAPI {
  endpoint: string
  method: string
  type: 'cold' | 'internal' | 'dead' | 'ghost'
  lastLegitimateCall: string
  daysInactive: number
  confidence: number
  recommendation: string
}

const mockData: ZombieAPI[] = [
  {
    endpoint: '/api/v1/old/legacy/users',
    method: 'GET',
    type: 'cold',
    lastLegitimateCall: 'Never',
    daysInactive: 120,
    confidence: 95,
    recommendation: 'Auto-block',
  },
  {
    endpoint: '/api/internal/monitoring/health',
    method: 'GET',
    type: 'internal',
    lastLegitimateCall: '3 months ago',
    daysInactive: 92,
    confidence: 78,
    recommendation: 'Require owner acknowledgement',
  },
  {
    endpoint: '/api/v2/deprecated/export',
    method: 'POST',
    type: 'dead',
    lastLegitimateCall: '6 months ago',
    daysInactive: 180,
    confidence: 99,
    recommendation: 'Auto-quarantine',
  },
  {
    endpoint: '/api/test/staging/load',
    method: 'POST',
    type: 'ghost',
    lastLegitimateCall: 'Never',
    daysInactive: 95,
    confidence: 88,
    recommendation: 'Honeypot redirect',
  },
  {
    endpoint: '/api/v1/admin/legacy/backup',
    method: 'GET',
    type: 'internal',
    lastLegitimateCall: '4 months ago',
    daysInactive: 105,
    confidence: 82,
    recommendation: 'Alert only',
  },
]

const typeColors = {
  cold: 'bg-blue-100 text-blue-800 border-blue-200',
  internal: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  dead: 'bg-red-100 text-red-800 border-red-200',
  ghost: 'bg-purple-100 text-purple-800 border-purple-200',
}

const methodColors = {
  GET: 'bg-blue-100 text-blue-800',
  POST: 'bg-green-100 text-green-800',
  DELETE: 'bg-red-100 text-red-800',
  PUT: 'bg-yellow-100 text-yellow-800',
  PATCH: 'bg-purple-100 text-purple-800',
}

const ZombieAPITable = () => {
  return (
    <div className="overflow-x-auto">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-warning-600" />
              <span>Zombie APIs</span>
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Endpoints unused for 90+ days but still reachable
            </p>
          </div>
          <button className="px-4 py-2 bg-warning-600 text-white rounded-lg hover:bg-warning-700 transition-colors text-sm font-medium">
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
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Last Legitimate Call
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Days Inactive
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Confidence
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Recommendation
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
                      typeColors[api.type]
                    }`}
                  >
                    {api.type.charAt(0).toUpperCase() + api.type.slice(1)} Zombie
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 flex items-center space-x-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>{api.lastLegitimateCall}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-semibold text-gray-900">{api.daysInactive} days</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${api.confidence}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{api.confidence}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-600">{api.recommendation}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1">
                    <Zap className="w-4 h-4" />
                    <span>Take Action</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing <span className="font-medium">1-5</span> of <span className="font-medium">23</span> zombie APIs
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

export default ZombieAPITable
