import React, { useEffect, useState } from 'react'
import { Bell, Bookmark, Calendar, CircleUserRound, Heart, LayoutDashboard, LogOut, Search, Settings, FolderOpenDot, LayersPlus, Moon, Sun } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { BsFileEarmarkPptFill } from "react-icons/bs";



const Sidebar = () => {
    const [night, setNight] = useState(true);
    const [selected, setselected] = useState(()=> localStorage.getItem('selected') || 'Dashboard');
    const navigate = useNavigate()
    const handleLogout = async () => {

        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(" http://127.0.0.1:9000/logout", {}, {
                withCredentials: true,
                headers: {
                    Authorization: `Bearer ${token}`
                },
            }
            )
            toast.success(res.data);    
            localStorage.removeItem("token");
            navigate("/login")
        } catch (error) {
            console.log(error)
        }
    }

    const arr1 = [
        { name: 'Dashboard', icon: <LayoutDashboard /> ,onClick : ()=>navigate('/dashboard') },
        { name: 'Profil', icon: <CircleUserRound /> ,onClick : ()=>navigate('/profile')},
        { name: 'Projects', icon: <FolderOpenDot /> ,onClick :()=> navigate('/projects')},
        { name: 'Add Project', icon: <LayersPlus /> ,onClick :()=> navigate('/add_project')},
        { name: 'Likes', icon: <Heart /> ,onClick :()=> navigate('/likes')},
        { name: 'Setting', icon: <Settings /> ,onClick : ()=>navigate('/setting')},
    ]

    const arr2 = [

        { name: 'Logout', icon: <LogOut />, onClick: handleLogout },
    ]

    useEffect(() => {
        localStorage.setItem('selected', selected);
    }, [selected]);

    return (
        <div className={`flex flex-col w-60 h-screen py-5   ${night ? 'bg-blue-950 text-white' : 'bg-white text-black border-r border-blue-950'}`}>

            <div className='flex gap-3 pl-5  items-center'>
                <svg fill="none" height="48" viewBox="0 0 38 48" width="38" xmlns="http://www.w3.org/2000/svg"><g fill={` ${night ? '#ffffff' : '#172554'}`} ><path d="m25.0008 24c0 3.3137-2.6863 6-6 6s-6-2.6863-6-6 2.6863-6 6-6 6 2.6863 6 6z" /><path d="m25.0008 10c0 3.3137-2.6863 6-6 6s-6-2.6863-6-6c0-3.31371 2.6863-6 6-6s6 2.68629 6 6z" /><path d="m37.125 31c0 3.3137-2.6863 6-6 6s-6-2.6863-6-6 2.6863-6 6-6 6 2.6863 6 6z" /><path d="m37.127 17.0002c0 3.3137-2.6863 6-6 6-3.3138 0-6-2.6863-6-6s2.6862-6 6-6c3.3137 0 6 2.6863 6 6z" /><path d="m25.0008 38c0 3.3137-2.6863 6-6 6s-6-2.6863-6-6 2.6863-6 6-6 6 2.6863 6 6z" /><path d="m12.877 17c0 3.3137-2.6863 6-6.00005 6-3.31371 0-5.999997-2.6863-5.999997-6s2.686287-6 5.999997-6c3.31375 0 6.00005 2.6863 6.00005 6z" /><path d="m12.875 30.9997c0 3.3137-2.6863 6-6 6-3.31371 0-6-2.6863-6-6s2.68629-6 6-6c3.3137 0 6 2.6863 6 6z" /></g></svg>
                <p className='text-2xl font-semibold'>FASTAPI</p>

                {/* dark mode */}
                {/* <div className={`border w-12 h-8 rounded-2xl flex justify-start items-center ${night ? 'bg-white border-white' : 'bg-blue-950 border-blue-950'}`}>
                    <div onClick={() => setNight(!night)}
                        className={`w-7 h-7  rounded-full flex justify-center items-center transform transition-transform duration-500 ease-in-out ${night ? "translate-x-4 bg-blue-950" : "translate-x-0.5 bg-white"}`}>
                        {
                            night ? <Moon size={20} className='justify-self-center' /> : <Sun size={20} className='justify-self-center ' />
                        }
                    </div>
                </div> */}

            </div>

            <div className='flex flex-col gap-3 items-center pt-10'>
                <div className='relative'>
                    <Search size={18} className='absolute left-2 translate-y-2/3 pointer-events-none' />
                    <input type="text" className={`px-2 py-2 w-52 outline-none border border-zinc-500 rounded-xl pl-8 border-trsn  ${night ? 'bg-blue-950' : 'bg-white'}`} />
                </div>
                {
                    arr1.map((value, indx) => (
                        <div key={indx} onClick={() => {setselected(value.name)
                                                         value.onClick();
                        }} className={`flex gap-3 border  rounded-xl w-48 items-center px-4 py-3 mt-3 border-transparent cursor-pointer ${selected == value.name ? 'bg-white text-black' : ''} ${night ? 'hover:bg-white hover:text-black ' : 'hover:bg-blue-950 hover:text-white'}`}>
                            {value.icon}
                            <p>{value.name}</p>
                        </div>
                    ))
                }
            </div>

            <div className='flex mt-auto mb-5  flex-col gap-2 items-center'>
                {
                    arr2.map((value, indx) => (
                        <div key={indx} onClick={() => {
                            setselected(value.name)
                            value.onClick()
                        }} className={`flex gap-3 border border-transparent rounded-xl w-48 items-center px-4 py-3 cursor-pointer ${selected == value.name ? 'bg-white text-black' : ''} ${night ? 'hover:bg-white hover:text-black ' : 'hover:bg-blue-950 hover:text-white'} `}>
                            {value.icon}
                            <p>{value.name}</p>
                        </div>
                    ))
                }
            </div>

        </div>
    )
}

export default Sidebar