import React from 'react'
import Navbar from "../../components/Navbar"
import { Outlet } from 'react-router'

const CubeSolverLayout = () => {
  return (
    <div className='h-screen w-screen flex flex-col overflow-x-hidden'>
        <Navbar/>
        <Outlet />
    </div>
  )
}

export default CubeSolverLayout