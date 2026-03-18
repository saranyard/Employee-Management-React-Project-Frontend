// import { useEffect, useState } from "react";
// import API from "../../services/api";
// import { useNavigate } from "react-router-dom";


// function Attendance() {

//   const [attendance, setAttendance] = useState([]);
//   const navigate = useNavigate();


//   useEffect(() => {
//     API.get("attendance/")
//       .then(res => setAttendance(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div className="container mt-4">

//       <h3>Attendance</h3>

//       <table className="table table-bordered mt-3">
//         <thead>
//           <tr>
//             <th>Employee</th>
//             <th>Date</th>
//             <th>Status</th>
//           </tr>
//         </thead>

//         <tbody>
//           {attendance.map(att => (
//             <tr key={att.id}>
//               <td>{att.employee}</td>
//               <td>{att.date}</td>
//               <td>{att.status}</td>
//             </tr>
//           ))}
//         </tbody>

//       </table>
//       <button
//         className="btn btn-secondary mt-3"
//         onClick={() => navigate("/admin/dashboard")}
//       >
//         ← Back to Dashboard
//       </button>
//     </div>
//   );
// }

// export default Attendance;






import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function Attendance() {

  const [attendance, setAttendance] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = () => {
    API.get("attendance/")
      .then(res => setAttendance(res.data))
      .catch(err => console.log(err));
  };

  // 🔥 UPDATE STATUS
  const updateStatus = (id, newStatus) => {
    API.patch(`attendance/${id}/`, { status: newStatus })
      .then(() => {
        fetchAttendance(); // refresh data
      })
      .catch(err => console.log(err.response?.data));
  };

  return (
    <div className="container mt-4">

      <h3>Attendance</h3>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th> {/* 🔥 NEW */}
          </tr>
        </thead>

        <tbody>
          {attendance.map(att => (
            <tr key={att.id}>
              <td>{att.employee_name}</td>
              <td>{att.date}</td>

              <td>
                <span className={
                  att.status === "Present" ? "text-success" : "text-danger"
                }>
                  {att.status}
                </span>
              </td>

              <td>
                {/* 🔥 Toggle Buttons */}
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => updateStatus(att.id, "Present")}
                >
                  Present
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => updateStatus(att.id, "Absent")}
                >
                  Absent
                </button>
              </td>

            </tr>
          ))}
        </tbody>

      </table>

      <button
        className="btn btn-secondary mt-3"
        onClick={() => navigate("/admin/dashboard")}
      >
        ← Back to Dashboard
      </button>

    </div>
  );
}

export default Attendance;