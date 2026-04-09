import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const Register = () => {
    const navigate = useNavigate()
    const [data, setData] = useState({
        email: "",
        password: ""
    });
    const handleSubmit = async(e) => {
        e.preventDefault()
        try {
            const res = await axios.post("http://127.0.0.1:9000/register", data,
                {
                    headers: {
                        "Content-Type": "application/json"
                    },
                    withCredentials: true
                }
            )
            toast.success(res.data)
            navigate('/login')
        } catch (error) {
           toast.error(error.response?.data?.detail);
        }
    }
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
                autoComplete='off'
            >
                <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

                <div className="mb-4">
                    <label className="block mb-1 font-semibold">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Enter your email"
                        value={data.email}
                        onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })}
                        autoComplete="off"
                    />
                </div>

                <div className="mb-6">
                    <label className="block mb-1 font-semibold">Password</label>
                    <input
                        type="password"
                        name="password"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Enter your password"
                        value={data.password}
                        onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })}
                        autoComplete='current-password'
                    />
                </div>
                <p className='text-right mb-4'>Already have a accoout? <span className='cursor-pointer text-blue-500' onClick={()=>navigate('/login')}>Login</span></p>
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                >Register</button>

            </form>
        </div>
    )
}

export default Register