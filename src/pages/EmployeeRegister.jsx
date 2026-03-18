// import { useState } from "react";
// import API from "../services/api";

// function EmployeeRegister() {

//     const [empId, setEmpId] = useState("");
//     const [password, setPassword] = useState("");

//     const handleRegister = async (e) => {

//         e.preventDefault();

//         try {

//             await API.post("employee-register/", {
//                 emp_id: empId,
//                 password: password
//             });

//             alert("Registration successful");

//         } catch {
//             alert("Invalid employee ID");
//         }

//     };

//     return (
//         <div className="container mt-5">

//             <h3>Employee Register</h3>

//             <form onSubmit={handleRegister}>

//                 <input
//                     type="text"
//                     className="form-control mb-3"
//                     placeholder="Employee ID"
//                     onChange={(e) => setEmpId(e.target.value)}
//                 />

//                 <input
//                     type="password"
//                     className="form-control mb-3"
//                     placeholder="Password"
//                     onChange={(e) => setPassword(e.target.value)}
//                 />

//                 <button className="btn btn-primary">Register</button>

//             </form>

//         </div>
//     );
// }

// export default EmployeeRegister;














import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function EmployeeRegister() {

    const [empId, setEmpId] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await API.post("employee-register/", {
                emp_id: empId,
                password: password
            });

            alert("Registration successful");

            // ✅ Clear fields
            setEmpId("");
            setPassword("");

            // ✅ Optional: auto redirect to login
            // navigate("/employee-login");

        } catch {
            alert("Invalid employee ID");
        }

    };

    return (
        <div className="container mt-5">

            <h3>Employee Register</h3>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Employee ID"
                    value={empId}                 // 🔥 IMPORTANT
                    onChange={(e) => setEmpId(e.target.value)}
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={password}             // 🔥 IMPORTANT
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="btn btn-primary w-100">Register</button>

            </form>

            {/* ✅ Login Option */}
            <div className="text-center mt-3">
                <p>Already registered?</p>

                <Link to="/employee-login" className="btn btn-success">
                    Go to Login
                </Link>
            </div>

        </div>
    );
}

export default EmployeeRegister;