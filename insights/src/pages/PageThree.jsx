export default function PageThree() {
  const settings = [
    { title: 'Account Settings', description: 'Manage your profile and account preferences', icon: '👤' },
    { title: 'Notifications', description: 'Control alert and notification preferences', icon: '🔔' },
    { title: 'Privacy & Security', description: 'Configure security options and permissions', icon: '🔐' },
    { title: 'Data & Storage', description: 'Manage your data retention policies', icon: '💾' },
    { title: 'Integrations', description: 'Connect third-party applications', icon: '🔗' },
    { title: 'API Keys', description: 'Manage your API credentials', icon: '🔑' },
  ]

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Settings & Configuration</h1>
        <p className="text-gray-600 text-lg font-medium">Customize your platform experience</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {settings.map((setting, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer hover:border-indigo-300"
          >
            <div className="flex items-start space-x-4">
              <span className="text-4xl group-hover:scale-125 transition-transform duration-300">{setting.icon}</span>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{setting.title}</h3>
                <p className="text-gray-600 text-sm">{setting.description}</p>
              </div>
              <span className="text-gray-400 group-hover:text-indigo-600 transition-colors text-xl">→</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl shadow-indigo-200 transform hover:scale-105 active:scale-95">
            Save Changes
          </button>
          <button className="px-6 py-3 border-2 border-gray-300 hover:border-indigo-300 text-gray-700 hover:text-indigo-600 font-semibold rounded-xl transition-all duration-200 hover:bg-indigo-50">
            Reset Defaults
          </button>
          <button className="px-6 py-3 border-2 border-red-300 hover:border-red-400 text-red-600 hover:text-red-700 font-semibold rounded-xl transition-all duration-200 hover:bg-red-50">
            Export Settings
          </button>
        </div>
      </div>
    </div>
  )
}
