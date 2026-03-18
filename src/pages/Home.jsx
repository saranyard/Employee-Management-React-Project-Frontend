import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (
        <div className="container mt-5">

            <h2 className="text-center mb-5">Employee Management System</h2>

            <div className="row justify-content-center">

                <div className="col-md-4">
                    <div className="card p-4 shadow text-center">
                        <h4>Admin Login</h4>
                        <button
                            className="btn btn-primary mt-3"
                            onClick={() => navigate("/admin-login")}
                        >
                            Login
                        </button>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card p-4 shadow text-center">
                        <h4>Employee Login</h4>
                        <button
                            className="btn btn-success mt-3"
                            onClick={() => navigate("/employee-login")}
                        >
                            Login
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Home;