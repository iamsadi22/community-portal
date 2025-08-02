"use client"

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = ["Feed", "Featured", "Members", "Overview"]

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6">
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab.toLowerCase())}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.toLowerCase()
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TabNavigation
