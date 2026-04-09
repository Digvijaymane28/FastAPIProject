import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Create_Project = () => {
  const navigate = useNavigate()

  const [projectData, setProjectData] = useState({
    name: "",
    description: "",
    start_date: "",
    end_date: ""
  })
  const token = localStorage.getItem("token");
  const handleSubmit = async (e) => {
    console.log(projectData)
    e.preventDefault()
    try {
      const res = await axios.post("http://127.0.0.1:9000/create_project", projectData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true
        }
      );
      toast.success(res.data.message)
      navigate("/dashboard")
    } catch (error) {
      toast.error(error.response?.data?.detail)
    }
  };

  return (
    <div className="flex items-center justify-center  ">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Project Details</h2>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">Title</label>
          <input
            type="text"
            name="name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none "
            placeholder="Enter project title"
            value={projectData.name}
            onChange={(e) => setProjectData({ ...projectData, [e.target.name]: e.target.value })}
            autoComplete="off"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            name="description"
            className="w-full px-4 py-1 border rounded-lg focus:outline-none "
            placeholder="Enter project description..."
            value={projectData.description}
            onChange={(e) => setProjectData({ ...projectData, [e.target.name]: e.target.value })}
            rows={4} // adjust height
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">Start date</label>
          <input
            type="date"
            name="start_date"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            placeholder="Enter start date"
            value={projectData.start_date}
            onChange={(e) => setProjectData({ ...projectData, [e.target.name]: e.target.value })}
            autoComplete="off"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">End date</label>
          <input
            type="date"
            name="end_date"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            placeholder="Enter end date"
            value={projectData.end_date}
            onChange={(e) => setProjectData({ ...projectData, [e.target.name]: e.target.value })}
            autoComplete="off"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >

          Add
        </button>
      </form>
    </div>
  );
};

export default Create_Project;