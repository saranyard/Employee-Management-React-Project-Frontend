// correct 1 
import { Link, useNavigate } from "react-router-dom";

import API from "../../services/api";

import { useEffect, useState } from "react";

function EmployeeDashboard() {
    const navigate = useNavigate();

    const [user, setUser] = useState({});


    const handleLogout = () => {
        localStorage.removeItem("token"); // remove JWT token
        navigate("/");                    // go to  home page
    }


    useEffect(() => {

        const empId = localStorage.getItem("emp_id");

        API.get("employees/")
            .then(res => {
                const emp = res.data.find(e => e.emp_id === empId);
                setUser(emp || {});
            })
            .catch(err => console.log(err));
    }, []);

    return (

        <div className="container-fluid">

            <div className="row">

                {/* Sidebar */}

                <div className="col-md-2 bg-dark text-white vh-100 p-3">

                    <h4 className="text-center">Employee</h4>

                    <ul className="nav flex-column mt-4">

                        <li className="nav-item mb-3">
                            <Link to="/employee/dashboard" className="nav-link text-white">
                                Dashboard
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/employee/profile" className="nav-link text-white">
                                My Profile
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/employee/leave" className="nav-link text-white">
                                Apply Leave
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/employee/my-leaves" className="nav-link text-white">
                                My Leaves
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/employee/daily-update" className="nav-link text-white">
                                Daily Update
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/employee/attendance" className="nav-link text-white">
                                Attendance
                            </Link>
                        </li>


                        <li className="nav-item mb-3">
                            <button
                                onClick={handleLogout}
                                className="btn btn-danger w-100"
                            >
                                Logout
                            </button>
                        </li>


                    </ul>

                </div>

                {/* Main Content */}

                <div className="col-md-10 p-4">

                    {/* <h2>Employee Dashboard</h2> */}
                    <h2>Hello, {user?.name || "Employee"}</h2>

                    <div className="row mt-4">

                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>My Profile</h5>
                                <p>View your details</p>
                                <Link to="/employee/profile" className="btn btn-primary">
                                    Open
                                </Link>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Apply Leave</h5>
                                <p>Request leave</p>
                                <Link to="/employee/leave" className="btn btn-primary">
                                    Apply
                                </Link>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>My Leaves</h5>
                                <p>Check leave status</p>
                                <Link to="/employee/my-leaves" className="btn btn-primary">
                                    View
                                </Link>
                            </div>
                        </div>

                        <div className="col-md-3 mb-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Daily Work</h5>
                                <p>Update daily tasks</p>
                                <Link to="/employee/daily-update" className="btn btn-primary">
                                    Update
                                </Link>
                            </div>
                        </div>




                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Attendance</h5>
                                <p>View your attendance</p>
                                <Link to="/employee/attendance" className="btn btn-primary">
                                    Open
                                </Link>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default EmployeeDashboard;







// new(not correct)
// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";

// function EmployeeDashboard() {
//     const navigate = useNavigate();
//     const [user, setUser] = useState({});

//     const handleLogout = () => {
//         localStorage.removeItem("token"); // remove JWT token
//         navigate("/");                    // go to home page
//     }

//     // Fetch logged-in employee info from Django
//     // useEffect(() => {
//     //     fetch("/api/current_user/", { credentials: "include" }) // include session cookie
//     //         .then(res => res.json())
//     //         .then(data => setUser(data))
//     //         .catch(err => console.error("Error fetching user:", err));
//     // }, []);

//     useEffect(() => {
//         const token = localStorage.getItem("token");

//         console.log("TOKEN:", token); // 👈 check in console

//         fetch("http://127.0.0.1:8000/api/current_employee/", {
//             method: "GET",
//             headers: {
//                 "Authorization": `Bearer ${token}`,   // 🔥 IMPORTANT
//                 "Content-Type": "application/json"
//             }
//         })
//             .then(res => res.json())
//             .then(data => {
//                 console.log(data);
//                 setUser(data);
//             })
//             .catch(err => console.error("Error:", err));
//     }, []);

//     return (
//         <div className="container-fluid">
//             <div className="row">

//                 {/* Sidebar */}
//                 <div className="col-md-2 bg-dark text-white vh-100 p-3">
//                     <h4 className="text-center">Employee</h4>
//                     <p className="text-center mt-2">Hello, {user.first_name || user.username}</p>

//                     <ul className="nav flex-column mt-4">

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/dashboard" className="nav-link text-white">
//                                 Dashboard
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/profile" className="nav-link text-white">
//                                 My Profile
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/leave" className="nav-link text-white">
//                                 Apply Leave
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/my-leaves" className="nav-link text-white">
//                                 My Leaves
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/daily-update" className="nav-link text-white">
//                                 Daily Update
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/attendance" className="nav-link text-white">
//                                 Attendance
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <button
//                                 onClick={handleLogout}
//                                 className="btn btn-danger w-100"
//                             >
//                                 Logout
//                             </button>
//                         </li>

//                     </ul>
//                 </div>

//                 {/* Main Content */}
//                 <div className="col-md-10 p-4">
//                     <h2>Welcome {user.first_name || user.username}</h2>

//                     <div className="row mt-4">

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>My Profile</h5>
//                                 <p>View your details</p>
//                                 <Link to="/employee/profile" className="btn btn-primary">
//                                     Open
//                                 </Link>
//                             </div>
//                         </div>

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>Apply Leave</h5>
//                                 <p>Request leave</p>
//                                 <Link to="/employee/leave" className="btn btn-primary">
//                                     Apply
//                                 </Link>
//                             </div>
//                         </div>

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>My Leaves</h5>
//                                 <p>Check leave status</p>
//                                 <Link to="/employee/my-leaves" className="btn btn-primary">
//                                     View
//                                 </Link>
//                             </div>
//                         </div>

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>Daily Work</h5>
//                                 <p>Update daily tasks</p>
//                                 <Link to="/employee/daily-update" className="btn btn-primary">
//                                     Update
//                                 </Link>
//                             </div>
//                         </div>

//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// }

// export default EmployeeDashboard;








// import { Link, useNavigate } from "react-router-dom";
// import API from "../../services/api";
// import { useEffect, useState } from "react";

// function EmployeeDashboard() {

//     const navigate = useNavigate();
//     const [user, setUser] = useState({});

//     const handleLogout = () => {
//         localStorage.clear();   // ✅ better than removeItem
//         navigate("/");
//     };

//     useEffect(() => {

//         // 🔥 STEP 1: CHECK IF EMPLOYEE EXISTS
//         API.get("employee/profile/")
//             .then(() => {
//                 // ✅ valid employee → continue
//             })
//             .catch(() => {
//                 alert("Employee deleted. Please login again.");
//                 localStorage.clear();
//                 navigate("/employee-login");
//             });

//         // 🔥 STEP 2: LOAD USER DATA
//         const empId = localStorage.getItem("emp_id");

//         API.get("employees/")
//             .then(res => {
//                 const emp = res.data.find(e => e.emp_id === empId);
//                 setUser(emp || {});
//             })
//             .catch(err => console.log(err));

//     }, [navigate]);

//     return (

//         <div className="container-fluid">
//             <div className="row">

//                 {/* Sidebar */}
//                 <div className="col-md-2 bg-dark text-white vh-100 p-3">

//                     <h4 className="text-center">Employee</h4>

//                     <ul className="nav flex-column mt-4">

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/dashboard" className="nav-link text-white">
//                                 Dashboard
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/profile" className="nav-link text-white">
//                                 My Profile
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/leave" className="nav-link text-white">
//                                 Apply Leave
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/my-leaves" className="nav-link text-white">
//                                 My Leaves
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/daily-update" className="nav-link text-white">
//                                 Daily Update
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <Link to="/employee/attendance" className="nav-link text-white">
//                                 Attendance
//                             </Link>
//                         </li>

//                         <li className="nav-item mb-3">
//                             <button
//                                 onClick={handleLogout}
//                                 className="btn btn-danger w-100"
//                             >
//                                 Logout
//                             </button>
//                         </li>

//                     </ul>
//                 </div>

//                 {/* Main Content */}
//                 <div className="col-md-10 p-4">

//                     <h2>Hello, {user?.name || "Employee"}</h2>

//                     <div className="row mt-4">

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>My Profile</h5>
//                                 <p>View your details</p>
//                                 <Link to="/employee/profile" className="btn btn-primary">
//                                     Open
//                                 </Link>
//                             </div>
//                         </div>

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>Apply Leave</h5>
//                                 <p>Request leave</p>
//                                 <Link to="/employee/leave" className="btn btn-primary">
//                                     Apply
//                                 </Link>
//                             </div>
//                         </div>

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>My Leaves</h5>
//                                 <p>Check leave status</p>
//                                 <Link to="/employee/my-leaves" className="btn btn-primary">
//                                     View
//                                 </Link>
//                             </div>
//                         </div>

//                         <div className="col-md-3 mb-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>Daily Work</h5>
//                                 <p>Update daily tasks</p>
//                                 <Link to="/employee/daily-update" className="btn btn-primary">
//                                     Update
//                                 </Link>
//                             </div>
//                         </div>

//                         <div className="col-md-3">
//                             <div className="card shadow p-3 text-center">
//                                 <h5>Attendance</h5>
//                                 <p>View your attendance</p>
//                                 <Link to="/employee/attendance" className="btn btn-primary">
//                                     Open
//                                 </Link>
//                             </div>
//                         </div>

//                     </div>

//                 </div>

//             </div>
//         </div>
//     );
// }

// export default EmployeeDashboard;