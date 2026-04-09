import React from 'react'
import { Navigate, Route, BrowserRouter as Router, Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectRoute from './routes/ProtectRoute'
import MainOutlet from './pages/MainOutlet';
import Dashboard from './pages/Dashboard';
import PublicRoute from './routes/PublicRoute';
import { Toaster } from 'react-hot-toast';
import Projects from './components/Projects';
import Create_Project from './components/Create_Project';
import Setting from './components/Setting';
import Likes from './components/Likes';
import Profile from './components/Profile';

const App = () => {
  return (
    <div>
      <Router>
        <Toaster position="top-center" />
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path='/' element={<Navigate to="/login" />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
          </Route>

          <Route element={<ProtectRoute />}>
            <Route element={<MainOutlet />}>
              <Route path='/dashboard' element={<Dashboard />} />
              <Route path='/projects' element={<Projects/>}/>
              <Route path='/add_project' element={<Create_Project/>}/>
              <Route path='/setting' element={<Setting/>}/>
              <Route path='/likes' element={<Likes/>}/>
              <Route path='/profile' element={<Profile/>}/>

            </Route>
          </Route>

        </Routes>

      </Router>
    </div>
  )
}

export default App