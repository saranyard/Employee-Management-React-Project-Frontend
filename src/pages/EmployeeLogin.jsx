// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../services/api";

// function EmployeeLogin() {

//   const [empId, setEmpId] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {

//     e.preventDefault();

//     try {
//       const res = await API.post("login/", {
//         username: empId,
//         password
//       });

//       localStorage.setItem("token", res.data.access);

//       navigate("/employee/dashboard");

//     } catch (error) {
//       alert("Invalid login");
//     }

//   };

//   return (
//     <div className="container mt-5">

//       <h3>Employee Login</h3>

//       <form onSubmit={handleLogin}>

//         <input
//           type="text"
//           placeholder="Employee ID"
//           className="form-control mb-3"
//           onChange={(e) => setEmpId(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="form-control mb-3"
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button className="btn btn-success">Login</button>

//       </form>

//       <p className="mt-3">
//         New employee? <Link to="/employee-register">Register</Link>
//       </p>

//     </div>
//   );
// }

// export default EmployeeLogin;





// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../services/api";

// function EmployeeLogin() {

//     const [empId, setEmpId] = useState("");
//     const [password, setPassword] = useState("");

//     const navigate = useNavigate();

//     const handleLogin = async (e) => {

//         e.preventDefault();

//         try {

//             const res = await API.post("login/", {
//                 username: empId,
//                 password: password
//             });

//             localStorage.setItem("token", res.data.access);
//             localStorage.setItem("refresh_token", res.data.refresh);  // ✅ ADD THIS new
//             localStorage.setItem("emp_id", empId);   // 🔥 ADD THIS LINE

//             navigate("/employee/dashboard");

//         } catch {
//             alert("Invalid Employee ID or Password");
//         }
//     };

//     return (
//         <div className="container mt-5">

//             <h3>Employee Login</h3>

//             <form onSubmit={handleLogin}>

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

//                 <button className="btn btn-primary w-100">Login</button>

//             </form>

//             <div className="text-center mt-3">
//                 <p>New Employee?</p>

//                 <Link to="/employee-register" className="btn btn-success">
//                     Register Here
//                 </Link>

//             </div>

//         </div>
//     );
// }

// export default EmployeeLogin;







// correct code 
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function EmployeeLogin() {

    const [empId, setEmpId] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        // ✅ Validate inputs
        if (!empId || !password) {
            alert("Please enter Employee ID and Password");
            return;
        }

        try {
            const res = await API.post("login/", {
                username: empId,
                password: password
            });

            // ✅ Store tokens
            localStorage.setItem("token", res.data.access);
            localStorage.setItem("refresh_token", res.data.refresh);

            // ✅ Store employee id (optional)
            localStorage.setItem("emp_id", empId);

            // ✅ Clear form
            setEmpId("");
            setPassword("");

            // ✅ Navigate
            navigate("/employee/dashboard");

        } catch (err) {
            console.log(err.response?.data); // 🔥 debug error
            alert("Invalid Employee ID or Password");
        }
    };

    return (
        <div className="container mt-5">

            <h3 className="text-center mb-4">Employee Login</h3>

            <form onSubmit={handleLogin}>

                {/* Employee ID */}
                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Employee ID"
                    value={empId}
                    onChange={(e) => setEmpId(e.target.value)}
                />

                {/* Password */}
                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {/* Login Button */}
                <button className="btn btn-primary w-100">
                    Login
                </button>

            </form>

            {/* Register Section */}
            <div className="text-center mt-3">
                <p>New Employee?</p>

                <Link to="/employee-register" className="btn btn-success">
                    Register Here
                </Link>
            </div>

        </div>
    );
}

export default EmployeeLogin;




// final code validation with deleted employee
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../services/api";

// function EmployeeLogin() {

//     const [empId, setEmpId] = useState("");
//     const [password, setPassword] = useState("");

//     const navigate = useNavigate();

//     const handleLogin = async (e) => {
//         e.preventDefault();

//         // ✅ Validate inputs
//         if (!empId || !password) {
//             alert("Please enter Employee ID and Password");
//             return;
//         }

//         // 🔥 IMPORTANT: Clear old tokens (fix deleted user issue)
//         localStorage.removeItem("token");
//         localStorage.removeItem("refresh_token");
//         localStorage.removeItem("emp_id");

//         try {
//             const res = await API.post("login/", {
//                 username: empId,
//                 password: password
//             });

//             // ✅ Store new tokens
//             localStorage.setItem("token", res.data.access);
//             localStorage.setItem("refresh_token", res.data.refresh);

//             // ✅ Store employee id
//             localStorage.setItem("emp_id", empId);

//             // ✅ Clear form
//             setEmpId("");
//             setPassword("");

//             // ✅ Navigate to dashboard
//             navigate("/employee/dashboard");

//         } catch (err) {
//             console.log(err.response?.data);

//             // 🔥 Show backend message if exists
//             const msg =
//                 err.response?.data?.detail ||
//                 err.response?.data?.error ||
//                 "Invalid Employee ID or Password";

//             alert(msg);
//         }
//     };

//     return (
//         <div className="container mt-5">

//             <h3 className="text-center mb-4">Employee Login</h3>

//             <form onSubmit={handleLogin}>

//                 {/* Employee ID */}
//                 <input
//                     type="text"
//                     className="form-control mb-3"
//                     placeholder="Employee ID"
//                     value={empId}
//                     onChange={(e) => setEmpId(e.target.value)}
//                 />

//                 {/* Password */}
//                 <input
//                     type="password"
//                     className="form-control mb-3"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                 />

//                 {/* Login Button */}
//                 <button className="btn btn-primary w-100">
//                     Login
//                 </button>

//             </form>

//             {/* Register Section */}
//             <div className="text-center mt-3">
//                 <p>New Employee?</p>

//                 <Link to="/employee-register" className="btn btn-success">
//                     Register Here
//                 </Link>
//             </div>

//         </div>
//     );
// }

// export default EmployeeLogin;