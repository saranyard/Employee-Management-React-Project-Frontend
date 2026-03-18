import { Link, useNavigate } from "react-router-dom";

function AdminDashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");  //remove JWT token
        navigate("/")                      // go to home page
    }


    return (

        <div className="container-fluid">

            <div className="row">

                {/* Sidebar */}
                <div className="col-md-2 bg-dark text-white vh-100 p-3">

                    <h4 className="text-center mb-4">Admin Panel</h4>

                    <ul className="nav flex-column">

                        <li className="nav-item mb-3">
                            <Link to="/admin/dashboard" className="nav-link text-white">
                                Dashboard
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/admin/employees" className="nav-link text-white">
                                Employees
                            </Link>
                        </li>

                        {/* <li className="nav-item mb-3">
                            <Link to="/admin/departments" className="nav-link text-white">
                                Departments
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/admin/designations" className="nav-link text-white">
                                Designations
                            </Link>
                        </li> */}

                        <li className="nav-item mb-3">
                            <Link to="/admin/attendance" className="nav-link text-white">
                                Attendance
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/admin/leaves" className="nav-link text-white">
                                Leave Requests
                            </Link>
                        </li>

                        <li className="nav-item mb-3">
                            <Link to="/admin/daily-updates" className="nav-link text-white">
                                Daily Updates
                            </Link>
                        </li>

                        {/* Logout Button */}
                        <li className="nav-item mt-4">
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

                    <h2>Admin Dashboard</h2>

                    <div className="row mt-4">

                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Employees</h5>
                                <p>Manage employees</p>
                                <Link to="/admin/employees" className="btn btn-primary">
                                    Open
                                </Link>
                            </div>
                        </div>

                        {/* <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Departments</h5>
                                <p>Manage departments</p>
                                <Link to="/admin/departments" className="btn btn-primary">
                                    Open
                                </Link>
                            </div>
                        </div> */}


                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Attendance</h5>
                                <p>Mark Attendance</p>
                                <Link to="/admin/attendance" className="btn btn-primary">
                                    Open
                                </Link>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Leave Requests</h5>
                                <p>Approve / Reject</p>
                                <Link to="/admin/leaves" className="btn btn-primary">
                                    Open
                                </Link>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow p-3 text-center">
                                <h5>Daily Updates</h5>
                                <p>View employee work</p>
                                <Link to="/admin/daily-updates" className="btn btn-primary">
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

export default AdminDashboard;