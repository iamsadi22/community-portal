// Mock data for the application
export const reactionTypes = [
  { type: "like", emoji: "👍", color: "text-blue-600" },
  { type: "love", emoji: "❤️", color: "text-red-500" },
  { type: "haha", emoji: "😂", color: "text-yellow-500" },
  { type: "wow", emoji: "😮", color: "text-yellow-500" },
  { type: "sad", emoji: "😢", color: "text-yellow-500" },
  { type: "angry", emoji: "😡", color: "text-orange-500" },
]

export const userGroups = [
  {
    id: 1,
    name: "React Developers",
    slug: "react-developers",
    thumbnail: "/placeholder.svg?height=40&width=40",
    members: 15420,
  },
  {
    id: 2,
    name: "UI/UX Designers",
    slug: "ui-ux-designers",
    thumbnail: "/placeholder.svg?height=40&width=40",
    members: 8930,
  },
  {
    id: 3,
    name: "Startup Founders",
    slug: "startup-founders",
    thumbnail: "/placeholder.svg?height=40&width=40",
    members: 12100,
  },
  {
    id: 4,
    name: "Photography Club",
    slug: "photography-club",
    thumbnail: "/placeholder.svg?height=40&width=40",
    members: 5670,
  },
]

// Posts organized by group
export const postsByGroup = {
  "react-developers": [
    {
      id: 1,
      author: "Sarah Johnson",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "React Developers",
      time: "2 hours ago",
      content:
        "Just discovered this amazing React hook for handling form validation. Has anyone tried using it in production?",
      images: ["/placeholder.svg?height=300&width=400"],
      reactions: { like: 24, love: 8, wow: 3 },
      comments: [
        {
          id: 1,
          author: "Mike Chen",
          avatar: "/placeholder.svg?height=32&width=32",
          time: "1 hour ago",
          content: "This looks great! I've been looking for something like this.",
          replies: [
            {
              id: 1,
              author: "Sarah Johnson",
              avatar: "/placeholder.svg?height=28&width=28",
              time: "45 min ago",
              content: "You should definitely try it out!",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      author: "David Kim",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "React Developers",
      time: "5 hours ago",
      content:
        "What's your favorite state management solution for React? I'm currently using Zustand and loving it!",
      images: [],
      reactions: { like: 18, love: 5, haha: 2 },
      comments: [],
    },
  ],
  "ui-ux-designers": [
    {
      id: 3,
      author: "Alex Rivera",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "UI/UX Designers",
      time: "4 hours ago",
      content:
        "Working on a new design system for our startup. Here are some components I've been designing. What do you think?",
      images: [
        "/placeholder.svg?height=200&width=300",
        "/placeholder.svg?height=200&width=300",
        "/placeholder.svg?height=200&width=300",
      ],
      reactions: { like: 45, love: 12, wow: 7 },
      comments: [],
    },
    {
      id: 4,
      author: "Emma Wilson",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "UI/UX Designers",
      time: "1 day ago",
      content:
        "Just finished a Figma workshop! The new auto-layout features are game-changing for responsive design.",
      images: ["/placeholder.svg?height=250&width=400"],
      reactions: { like: 32, love: 15, wow: 8 },
      comments: [],
    },
  ],
  "startup-founders": [
    {
      id: 5,
      author: "James Rodriguez",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "Startup Founders",
      time: "3 hours ago",
      content:
        "Just closed our Series A funding round! 🎉 Thanks to everyone who believed in our vision. What's your fundraising experience?",
      images: ["/placeholder.svg?height=300&width=400"],
      reactions: { like: 67, love: 23, wow: 12 },
      comments: [],
    },
    {
      id: 6,
      author: "Lisa Chen",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "Startup Founders",
      time: "6 hours ago",
      content:
        "Looking for a technical co-founder for my SaaS idea. Anyone interested in the productivity space?",
      images: [],
      reactions: { like: 12, love: 3, wow: 1 },
      comments: [],
    },
  ],
  "photography-club": [
    {
      id: 7,
      author: "Sophie Taylor",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "Photography Club",
      time: "2 hours ago",
      content:
        "Captured this amazing sunset at the beach today! The golden hour lighting was perfect. 📸",
      images: [
        "/placeholder.svg?height=300&width=400",
        "/placeholder.svg?height=300&width=400",
      ],
      reactions: { like: 89, love: 34, wow: 15 },
      comments: [],
    },
    {
      id: 8,
      author: "John Doe",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      group: "Photography Club",
      time: "1 day ago",
      content:
        "What's your favorite lens for street photography? I'm thinking of upgrading my kit.",
      images: ["/placeholder.svg?height=250&width=350"],
      reactions: { like: 23, love: 7, wow: 3 },
      comments: [],
    },
  ],
}

// Default posts for community view (mixed from all groups)
export const posts = [
  {
    id: 1,
    author: "Sarah Johnson",
    authorAvatar: "/placeholder.svg?height=40&width=40",
    group: "React Developers",
    time: "2 hours ago",
    content:
      "Just discovered this amazing React hook for handling form validation. Has anyone tried using it in production?",
    images: ["/placeholder.svg?height=300&width=400"],
    reactions: { like: 24, love: 8, wow: 3 },
    comments: [
      {
        id: 1,
        author: "Mike Chen",
        avatar: "/placeholder.svg?height=32&width=32",
        time: "1 hour ago",
        content: "This looks great! I've been looking for something like this.",
        replies: [
          {
            id: 1,
            author: "Sarah Johnson",
            avatar: "/placeholder.svg?height=28&width=28",
            time: "45 min ago",
            content: "You should definitely try it out!",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    author: "Alex Rivera",
    authorAvatar: "/placeholder.svg?height=40&width=40",
    group: "UI/UX Designers",
    time: "4 hours ago",
    content:
      "Working on a new design system for our startup. Here are some components I've been designing. What do you think?",
    images: [
      "/placeholder.svg?height=200&width=300",
      "/placeholder.svg?height=200&width=300",
      "/placeholder.svg?height=200&width=300",
    ],
    reactions: { like: 45, love: 12, wow: 7 },
    comments: [],
  },
  {
    id: 5,
    author: "James Rodriguez",
    authorAvatar: "/placeholder.svg?height=40&width=40",
    group: "Startup Founders",
    time: "3 hours ago",
    content:
      "Just closed our Series A funding round! 🎉 Thanks to everyone who believed in our vision. What's your fundraising experience?",
    images: ["/placeholder.svg?height=300&width=400"],
    reactions: { like: 67, love: 23, wow: 12 },
    comments: [],
  },
  {
    id: 7,
    author: "Sophie Taylor",
    authorAvatar: "/placeholder.svg?height=40&width=40",
    group: "Photography Club",
    time: "2 hours ago",
    content:
      "Captured this amazing sunset at the beach today! The golden hour lighting was perfect. 📸",
    images: [
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    reactions: { like: 89, love: 34, wow: 15 },
    comments: [],
  },
]

export const friends = [
  { id: 1, name: "Emma Wilson", avatar: "/placeholder.svg?height=40&width=40" },
  { id: 2, name: "David Kim", avatar: "/placeholder.svg?height=40&width=40" },
  { id: 3, name: "Lisa Chen", avatar: "/placeholder.svg?height=40&width=40" },
  { id: 4, name: "James Rodriguez", avatar: "/placeholder.svg?height=40&width=40" },
  { id: 5, name: "Sophie Taylor", avatar: "/placeholder.svg?height=40&width=40" },
]

export const groupData = {
  "react-developers": {
    name: "React Developers",
    privacy: "Public",
    members: 15420,
    coverPhoto: "/placeholder.svg?height=300&width=800",
    description: "A community for React developers to share knowledge, ask questions, and collaborate on projects.",
    rules: ["Be respectful to all members", "No spam or self-promotion", "Keep discussions relevant to React"],
    newMembers: [
      { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 1 },
      { name: "Jane Smith", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 2 },
    ],
    membersList: [
      { id: 1, name: "Syed Abid Hossain", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 0 },
      { id: 2, name: "Md. Razun Mia", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 19 },
      { id: 3, name: "দেওয়ার সাইদুজ্জামান তুহিন", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 30 },
      { id: 4, name: "Farshid Chowdhury", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 50 },
      { id: 5, name: "Mahir Ashraf Dhrubo", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 0 },
      { id: 6, name: "Vassos Hadjivassilou", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 0 },
    ],
  },
  "ui-ux-designers": {
    name: "UI/UX Designers",
    privacy: "Public",
    members: 8930,
    coverPhoto: "/placeholder.svg?height=300&width=800",
    description: "A community for UI/UX designers to share design inspiration, discuss trends, and collaborate on projects.",
    rules: ["Share constructive feedback", "Credit original designers", "Keep discussions design-focused"],
    newMembers: [
      { name: "Alex Rivera", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 1 },
      { name: "Emma Wilson", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 3 },
    ],
    membersList: [
      { id: 1, name: "Alex Rivera", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 12 },
      { id: 2, name: "Emma Wilson", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 8 },
      { id: 3, name: "Design Master", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 25 },
      { id: 4, name: "Creative Pro", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 15 },
      { id: 5, name: "UI Expert", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 30 },
      { id: 6, name: "UX Guru", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 22 },
    ],
  },
  "startup-founders": {
    name: "Startup Founders",
    privacy: "Public",
    members: 12100,
    coverPhoto: "/placeholder.svg?height=300&width=800",
    description: "A community for startup founders to share experiences, discuss challenges, and network with fellow entrepreneurs.",
    rules: ["Be supportive of other founders", "Share valuable insights", "No self-promotion without context"],
    newMembers: [
      { name: "James Rodriguez", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 1 },
      { name: "Lisa Chen", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 2 },
    ],
    membersList: [
      { id: 1, name: "James Rodriguez", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 5 },
      { id: 2, name: "Lisa Chen", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 12 },
      { id: 3, name: "Startup CEO", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 18 },
      { id: 4, name: "Tech Founder", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 8 },
      { id: 5, name: "Innovation Leader", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 15 },
      { id: 6, name: "Entrepreneur", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 10 },
    ],
  },
  "photography-club": {
    name: "Photography Club",
    privacy: "Public",
    members: 5670,
    coverPhoto: "/placeholder.svg?height=300&width=800",
    description: "A community for photography enthusiasts to share their work, discuss techniques, and inspire each other.",
    rules: ["Share your best work", "Provide constructive feedback", "Credit photographers when sharing"],
    newMembers: [
      { name: "Sophie Taylor", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 1 },
      { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", joinedDays: 2 },
    ],
    membersList: [
      { id: 1, name: "Sophie Taylor", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 3 },
      { id: 2, name: "John Doe", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 7 },
      { id: 3, name: "Photo Pro", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 12 },
      { id: 4, name: "Lens Master", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 9 },
      { id: 5, name: "Capture Artist", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 6 },
      { id: 6, name: "Visual Storyteller", avatar: "/placeholder.svg?height=40&width=40", mutualFriends: 14 },
    ],
  },
}

export const mockReactions = {
  1: [
    {
      userId: 1,
      name: "Syed Abid Hossain",
      avatar: "/placeholder.svg?height=40&width=40",
      type: "love",
      mutualFriends: 0,
    },
    {
      userId: 2,
      name: "Md. Razun Mia",
      avatar: "/placeholder.svg?height=40&width=40",
      type: "like",
      mutualFriends: 19,
    },
    {
      userId: 3,
      name: "দেওয়ার সাইদুজ্জামান তুহিন",
      avatar: "/placeholder.svg?height=40&width=40",
      type: "like",
      mutualFriends: 30,
    },
    {
      userId: 4,
      name: "Farshid Chowdhury",
      avatar: "/placeholder.svg?height=40&width=40",
      type: "like",
      mutualFriends: 50,
    },
    {
      userId: 5,
      name: "Mahir Ashraf Dhrubo",
      avatar: "/placeholder.svg?height=40&width=40",
      type: "like",
      mutualFriends: 0,
    },
    {
      userId: 6,
      name: "Vassos Hadjivassilou",
      avatar: "/placeholder.svg?height=40&width=40",
      type: "like",
      mutualFriends: 0,
    },
    {
      userId: 7,
      name: "Gobinda Tarafdar",
      avatar: "/placeholder.svg?height=40&width=40",
      type: "like",
      mutualFriends: 31,
    },
  ],
}
