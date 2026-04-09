import axios from 'axios';
import React, { useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';

const Projects = () => {
    const token = localStorage.getItem("token");

    const [query, setQuery] = useState("");
    const [projects, setProjects] = useState([]);
    const [Error, setError] = useState();
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://127.0.0.1:9000/get_projects",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                setProjects(res.data.data);
            } catch (error) {
                console.log(error)
            }
        }
        fetchData()
    }, [token])

    const handleChange = async (e) => {
        const value = e.target.value;
        setQuery(value);
        try {
            const res = await axios.get(`http://127.0.0.1:9000/search_projects/?q=${value}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )
            setError(res.data.detail)
            setProjects(res.data.projects)
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <div className='flex flex-col gap-10'>
            <div className='flex justify-center gap-4'>
                <input type="text" value={query} className='outline-none border rounded-md px-3 py-1' placeholder='Search Project...' onChange={(e) => handleChange(e)} />
            </div>
            {
                !Error ? 
                    <div className='grid grid-cols-3 gap-10'>
                        {
                            projects?.map((project, indx) => (
                                <div key={indx}>
                                    <div className=' flex flex-col border rounded-xl shadow-lg px-4 py-4 min-h-48 gap-2'>
                                        <p><span className='font-medium'>Title : </span>{project.name}</p>
                                        <p className='text-justify'><span className='font-medium'>About Project : </span>{project.description}</p>
                                        <div className='flex justify-between mt-auto'>
                                            <p><span className='font-medium'>Start Date : </span> {project.start_date}</p>
                                            <p><span className='font-medium'>End Date : </span> {project.end_date}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                : 
                <div className='flex justify-center'>
                    <p className=''>{Error}</p>
                </div>
                
            }
        </div>
    )
}

export default Projects