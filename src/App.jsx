// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App





// import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Routes, Route } from "react-router-dom";

// from pages folder 
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import EmployeeLogin from "./pages/EmployeeLogin";
import EmployeeRegister from "./pages/EmployeeRegister";

// from admin folder inside pages folder
import AdminDashboard from "./pages/admin/AdminDashboard";
import Employees from "./pages/admin/Employees";
import Departments from "./pages/admin/Departments";
import Designations from "./pages/admin/Designations";
import Attendance from "./pages/admin/Attendance";
import LeaveRequests from "./pages/admin/LeaveRequests";
import DailyUpdates from "./pages/admin/DailyUpdates";


// from employee folder inside pages folder
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import EmployeeProfile from "./pages/employee/EmployeeProfile";
import ApplyLeave from "./pages/employee/ApplyLeave";
import MyLeaves from "./pages/employee/MyLeaves";
import DailyUpdate from "./pages/employee/DailyUpdate";
import EmployeeAttendance from "./pages/employee/EmployeeAttendance";

function App() {
  return (

    // <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/admin-login" element={<AdminLogin />} />

      <Route path="/employee-login" element={<EmployeeLogin />} />



      <Route path="/employee-register" element={<EmployeeRegister />} />


      {/* from admin folder */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />

      <Route path="/admin/employees" element={<Employees />} />

      <Route path="/admin/departments" element={<Departments />} />

      <Route path="/admin/designations" element={<Designations />} />

      <Route path="/admin/attendance" element={<Attendance />} />

      <Route path="/admin/leaves" element={<LeaveRequests />} />

      <Route path="/admin/daily-updates" element={<DailyUpdates />} />


      {/* from employee folder  */}
      <Route path="/employee/dashboard" element={<EmployeeDashboard />} />

      <Route path="/employee/profile" element={<EmployeeProfile />} />

      <Route path="/employee/leave" element={<ApplyLeave />} />

      <Route path="/employee/my-leaves" element={<MyLeaves />} />

      <Route path="/employee/daily-update" element={<DailyUpdate />} />

      <Route path="/employee/attendance" element={<EmployeeAttendance />} />

    </Routes>
    // </BrowserRouter>
  );
}

export default App;