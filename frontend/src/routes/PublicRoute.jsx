import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const PublicRoute = () => {
    const isAutheticated = !!localStorage.getItem("token")
  return isAutheticated ? <Navigate to="/dashboard"/> : <Outlet/>
}

export default PublicRoute