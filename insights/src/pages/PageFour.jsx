export default function PageFour() {
  const reports = [
    {
      title: 'Monthly Performance Report',
      date: 'March 2024',
      status: 'Completed',
      progress: 100,
      icon: '📈',
    },
    {
      title: 'Quarterly Revenue Analysis',
      date: 'Q1 2024',
      status: 'In Progress',
      progress: 65,
      icon: '💰',
    },
    {
      title: 'Network Traffic Trends',
      date: 'February 2024',
      status: 'Completed',
      progress: 100,
      icon: '📶',
    },
    {
      title: 'Customer Satisfaction Survey',
      date: 'April 2024',
      status: 'Pending',
      progress: 20,
      icon: '😊',
    },
  ]

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
        <p className="text-gray-600 text-lg font-medium">View and export comprehensive business reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reports.map((report, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-3">
                <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{report.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{report.title}</h3>
                  <p className="text-sm text-gray-500">{report.date}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  report.status === 'Completed'
                    ? 'bg-green-100 text-green-700'
                    : report.status === 'In Progress'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
              >
                {report.status}
              </span>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 font-medium">Progress</span>
                <span className="text-gray-900 font-bold">{report.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${report.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-600 font-bold rounded-lg transition-all duration-200">
                View
              </button>
              <button className="flex-1 px-4 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-600 font-bold rounded-lg transition-all duration-200">
                Export
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Schedule New Report</h2>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold text-sm mb-2.5">Report Type</label>
              <select className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-200 font-medium">
                <option>Performance</option>
                <option>Revenue</option>
                <option>Traffic</option>
                <option>Custom</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold text-sm mb-2.5">Frequency</label>
              <select className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-200 font-medium">
                <option>Weekly</option>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Annually</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl shadow-indigo-200 transform hover:scale-105 active:scale-95">
            Schedule Report
          </button>
        </form>
      </div>
    </div>
  )
}
