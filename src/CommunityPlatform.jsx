"use client"

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"

// Components
import CommunityView from "./components/CommunityView"
import GroupView from "./components/GroupView"

const CommunityPlatform = () => {
  // For standalone development, use a simple basename
  const basename = '/'

  return (
    <Router basename={basename}>
      <Routes>
        <Route path="/" element={<CommunityView />} />
        <Route path="/space/:groupSlug" element={<GroupView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default CommunityPlatform
