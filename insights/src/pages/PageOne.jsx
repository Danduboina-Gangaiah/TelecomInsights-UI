import Chat from '../components/Chat'

export default function PageOne() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">AI Chat Assistant</h1>
        <p className="text-gray-600 text-lg font-medium mb-4">Ask questions about your telecom data and get intelligent insights instantly</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center space-x-2 text-gray-700 text-sm font-medium">
            <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs">✓</span>
            <span>Real-time Analysis</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700 text-sm font-medium">
            <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs">✓</span>
            <span>Data-driven Insights</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700 text-sm font-medium">
            <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs">✓</span>
            <span>Smart Recommendations</span>
          </div>
        </div>
      </div>

      <Chat />
    </div>
  )
}
