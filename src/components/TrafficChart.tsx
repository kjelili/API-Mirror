import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { time: '00:00', shadow: 120, zombie: 45, legitimate: 850 },
  { time: '04:00', shadow: 95, zombie: 38, legitimate: 720 },
  { time: '08:00', shadow: 180, zombie: 52, legitimate: 1200 },
  { time: '12:00', shadow: 240, zombie: 68, legitimate: 1500 },
  { time: '16:00', shadow: 210, zombie: 58, legitimate: 1350 },
  { time: '20:00', shadow: 165, zombie: 48, legitimate: 980 },
]

const TrafficChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <defs>
          <linearGradient id="colorShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorZombie" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorLegitimate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis 
          dataKey="time" 
          stroke="#6b7280"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="#6b7280"
          style={{ fontSize: '12px' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '8px 12px',
          }}
          labelStyle={{ color: '#374151', fontWeight: 600 }}
        />
        <Area
          type="monotone"
          dataKey="legitimate"
          stackId="1"
          stroke="#22c55e"
          fill="url(#colorLegitimate)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="shadow"
          stackId="2"
          stroke="#ef4444"
          fill="url(#colorShadow)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="zombie"
          stackId="3"
          stroke="#f59e0b"
          fill="url(#colorZombie)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export default TrafficChart
