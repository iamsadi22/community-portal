import { GlobeIcon, LockIcon, UsersIcon } from "./Icons"

const RightSidebar = ({ groupData, currentGroup }) => {
  const group = groupData[currentGroup?.slug]
  if (!group) return null

  return (
    <div className="w-80 bg-white h-screen overflow-y-auto border-l border-gray-200">
      <div className="p-4 space-y-6">
        {/* Group Info */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">About this group</h3>
          <p className="text-sm text-gray-700 mb-3">{group.description}</p>
        </div>

        {/* New Members */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">New Members</h3>
          <div className="space-y-3">
            {group.newMembers.map((member, index) => (
              <div key={index} className="flex items-center space-x-3">
                <img src={member.avatar || "/placeholder.svg"} alt={member.name} className="w-10 h-10 rounded-full" />
                <div>
                  <h4 className="font-medium text-gray-900">{member.name}</h4>
                  <p className="text-sm text-gray-500">
                    Joined {member.joinedDays} day{member.joinedDays > 1 ? "s" : ""} ago
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightSidebar
