import { Routes, Route } from 'react-router-dom'
import Home        from '../Pages/Home'
import Login         from '../Pages/Login'
import Profile       from '../Pages/Profile'
import CommunityPage from '../Pages/CommunityPage'
import {Trending}     from '../Pages/Trending'
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"                     element={<Login />}          />
      <Route path="/home"                  element={<Home />}          />
      <Route path="/login"             element={<Login />}         />
      <Route path="/u/:username"       element={<Profile />}       />
      <Route path="/community"  element={<CommunityPage />} />
      <Route path="/trending"          element={<Trending />}       />
    </Routes>
  )
}