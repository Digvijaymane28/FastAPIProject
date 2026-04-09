// import React from 'react'
// import { Navigate, Route, BrowserRouter as Router, Routes, useNavigate } from 'react-router-dom'
// import Login from './pages/Login';
// import Register from './pages/Register';
// import ProtectRoute from './routes/ProtectRoute'
// import MainOutlet from './pages/MainOutlet';
// import Dashboard from './pages/Dashboard';
// import PublicRoute from './routes/PublicRoute';
// import { Toaster } from 'react-hot-toast';
// import Projects from './components/Projects';
// import Create_Project from './components/Create_Project';
// import Setting from './components/Setting';
// import Likes from './components/Likes';
// import Profile from './components/Profile';

// const App = () => {
//   return (
//     <div>
//       <Router>
//         <Toaster position="top-center" />
//         <Routes>
//           <Route element={<PublicRoute />}>
//             <Route path='/' element={<Navigate to="/login" />} />
//             <Route path='/login' element={<Login />} />
//             <Route path='/register' element={<Register />} />
//           </Route>

//           <Route element={<ProtectRoute />}>
//             <Route element={<MainOutlet />}>
//               <Route path='/dashboard' element={<Dashboard />} />
//               <Route path='/projects' element={<Projects/>}/>
//               <Route path='/add_project' element={<Create_Project/>}/>
//               <Route path='/setting' element={<Setting/>}/>
//               <Route path='/likes' element={<Likes/>}/>
//               <Route path='/profile' element={<Profile/>}/>

//             </Route>
//           </Route>

//         </Routes>

//       </Router>
//     </div>
//   )
// }

// export default App



import React, { useState } from "react";
import Modal from "./Modal/Modal";
import DynamicForm from "./components/DynamicForm";

export default function App() {
  const [open, setOpen] = useState(false);

  const fields = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "password", label: "Password", type: "password" },
    {
      name: "role",
      label: "Role",
      type: "select",
      options: [
        { label: "User", value: "user" },
        { label: "Admin", value: "admin" },
      ],
    },
    { name: "bio", label: "Bio", type: "textarea" },
    { name: "agree", label: "Agree to Terms", type: "checkbox" },
  ];

  const handleSubmit = (data) => {
    console.log("Form Data:", data);
    setOpen(false);
  };

  return (
    <div className="p-10">
      <button
        onClick={() => setOpen(true)}
        className="bg-black text-white px-4 py-2 rounded-lg"
      >
        Open Modal
      </button>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <h2 className="text-xl font-semibold mb-4">Dynamic Form</h2>
        <DynamicForm fields={fields} onSubmit={handleSubmit} />
      </Modal>
    </div>
  );
}