// import { useState } from "react";
// import API from "../../services/api";
// import { useNavigate } from "react-router-dom";


// function DailyUpdate() {

//   const [task, setTask] = useState("");
//   const [hours, setHours] = useState("");
//   const navigate = useNavigate();


//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     try {

//       await API.post("daily-updates/", {
//         task: task,
//         hours_worked: hours
//       });

//       alert("Daily work updated");

//     } catch {
//       alert("Error submitting update");
//     }

//   };

//   return (
//     <div className="container mt-4">

//       <h3>Daily Work Update</h3>

//       <form onSubmit={handleSubmit} className="mt-3">

//         <input
//           type="text"
//           className="form-control mb-3"
//           placeholder="Task"
//           onChange={(e) => setTask(e.target.value)}
//         />

//         <input
//           type="number"
//           className="form-control mb-3"
//           placeholder="Hours Worked"
//           onChange={(e) => setHours(e.target.value)}
//         />

//         <button className="btn btn-primary">Submit</button>

//       </form> <br />
//       <button
//         className="btn btn-secondary mb-3"
//         onClick={() => navigate("/employee/dashboard")}
//       >
//         ← Back to Dashboard
//       </button>

//     </div>
//   );
// }

// export default DailyUpdate;










// import { useState, useEffect } from "react";
// import API from "../../services/api";
// import { useNavigate } from "react-router-dom";

// function DailyUpdate() {

//   const [task, setTask] = useState("");
//   const [hours, setHours] = useState("");
//   const [status, setStatus] = useState("");
//   const [employee, setEmployee] = useState("");
//   const [employees, setEmployees] = useState([]);

//   const navigate = useNavigate();

//   // 🔥 Fetch employees
//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         const res = await API.get("employees/");
//         setEmployees(res.data);
//       } catch (err) {
//         console.log(err);
//       }
//     };
//     fetchEmployees();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await API.post("daily-updates/", {
//         task: task,
//         hours_worked: hours,
//         status: status,
//         employee: employee
//       });

//       alert("Daily work updated");

//     } catch (error) {
//       console.log(error.response?.data);
//       alert(JSON.stringify(error.response?.data));
//     }
//   };

//   return (
//     <div className="container mt-4">

//       <h3>Daily Work Update</h3>

//       <form onSubmit={handleSubmit} className="mt-3">

//         <input
//           type="text"
//           className="form-control mb-3"
//           placeholder="Task"
//           onChange={(e) => setTask(e.target.value)}
//         />

//         <input
//           type="number"
//           className="form-control mb-3"
//           placeholder="Hours Worked"
//           onChange={(e) => setHours(e.target.value)}
//         />

//         {/* ✅ Status Dropdown */}
//         <select
//           className="form-control mb-3"
//           onChange={(e) => setStatus(e.target.value)}
//         >
//           <option value="">Select Status</option>
//           <option value="Pending">Pending</option>
//           <option value="Completed">Completed</option>
//         </select>

//         {/* ✅ Employee Dropdown */}
//         <select
//           className="form-control mb-3"
//           onChange={(e) => setEmployee(e.target.value)}
//         >
//           <option value="">Select Employee</option>
//           {employees.map((emp) => (
//             <option key={emp.id} value={emp.id}>
//               {emp.username}
//             </option>
//           ))}
//         </select>

//         <button className="btn btn-primary">Submit</button>

//       </form>

//       <br />

//       <button
//         className="btn btn-secondary mb-3"
//         onClick={() => navigate("/employee/dashboard")}
//       >
//         ← Back to Dashboard
//       </button>

//     </div>
//   );
// }

// export default DailyUpdate;












import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function DailyUpdate() {

  const [task, setTask] = useState("");
  const [hours, setHours] = useState("");
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("daily-updates/", {
        task: task,
        hours_worked: hours,
        status: status,
        date: date   // ✅ sending date
      });

      alert("Daily work updated");

    } catch (error) {
      console.log(error.response?.data);
      alert(JSON.stringify(error.response?.data));
    }
  };

  return (
    <div className="container mt-4">

      <h3>Daily Work Update</h3>

      <form onSubmit={handleSubmit} className="mt-3">

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Task"
          onChange={(e) => setTask(e.target.value)}
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Hours Worked"
          onChange={(e) => setHours(e.target.value)}
        />

        {/* ✅ Date */}
        <input
          type="date"
          className="form-control mb-3"
          onChange={(e) => setDate(e.target.value)}
        />

        {/* ✅ Status */}
        <select
          className="form-control mb-3"
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Select Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <button className="btn btn-primary">Submit</button>

      </form>

      <br />

      <button
        className="btn btn-secondary mb-3"
        onClick={() => navigate("/employee/dashboard")}
      >
        ← Back to Dashboard
      </button>

    </div>
  );
}

export default DailyUpdate;