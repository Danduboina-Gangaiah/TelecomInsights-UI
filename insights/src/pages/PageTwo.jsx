export default function PageTwo() {
  const stats = [
    { label: 'Total Users', value: '12.5K', icon: '👥', color: 'from-blue-100 to-blue-200', textColor: 'text-blue-600' },
    { label: 'Active Sessions', value: '8.3K', icon: '🟢', color: 'from-green-100 to-green-200', textColor: 'text-green-600' },
    { label: 'Network Load', value: '78%', icon: '📊', color: 'from-yellow-100 to-yellow-200', textColor: 'text-yellow-600' },
    { label: 'Uptime', value: '99.8%', icon: '⚡', color: 'from-purple-100 to-purple-200', textColor: 'text-purple-600' },
  ]

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600 text-lg font-medium">Real-time network and user metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer hover:scale-105"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl group-hover:scale-125 transition-transform duration-300">{stat.icon}</span>
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}></div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Network Performance</h2>
        <div className="space-y-6">
          {['North Region', 'South Region', 'East Region', 'West Region'].map((region, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-semibold">{region}</span>
                <span className="text-gray-600 text-sm font-bold">{85 - idx * 5}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${85 - idx * 5}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
