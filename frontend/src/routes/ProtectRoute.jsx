import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';

const ProtectRoute = () => {
    const isAutheticated = localStorage.getItem("token");
  return isAutheticated ? <Outlet/> : <Navigate to="/login"/>
}

export default ProtectRoute