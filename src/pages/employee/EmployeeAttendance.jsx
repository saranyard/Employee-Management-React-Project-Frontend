import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";


function EmployeeAttendance() {

  const [attendance, setAttendance] = useState([]);
  const navigate = useNavigate();

  // 1 
  // useEffect(() => {
  //   API.get("attendance/")
  //     .then(res => setAttendance(res.data))
  //     .catch(err => console.log(err));
  // }, []);


  // 2 
  // useEffect(() => {
  //   const empId = localStorage.getItem("emp_id");

  //   API.get("attendance/")
  //     .then(res => {
  //       const filtered = res.data.filter(a => a.employee === empId);
  //       setAttendance(filtered);
  //     })
  //     .catch(err => console.log(err));
  // }, []);


  // 3 
  useEffect(() => {
    API.get("my-attendance/")
      .then(res => setAttendance(res.data))
      .catch(err => console.log(err));
  }, []);


  return (
    <div className="container mt-4">

      <h3>My Attendance</h3>

      <table className="table table-bordered mt-3">

        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map(a => (
            <tr key={a.id}>
              <td>{a.date}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>

      </table>
      <button
        className="btn btn-secondary mb-3"
        onClick={() => navigate("/employee/dashboard")}
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default EmployeeAttendance;