// import { useEffect, useState } from "react";
// import API from "../../services/api";

// function LeaveRequests() {

//   const [leaves, setLeaves] = useState([]);

//   useEffect(() => {
//     API.get("leaves/")
//       .then(res => setLeaves(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div className="container mt-4">

//       <h3>Leave Requests</h3>

//       <table className="table table-bordered mt-3">

//         <thead>
//           <tr>
//             <th>Employee</th>
//             <th>Leave Type</th>
//             <th>Start</th>
//             <th>End</th>
//             <th>Status</th>
//           </tr>
//         </thead>

//         <tbody>
//           {leaves.map(l => (
//             <tr key={l.id}>
//               <td>{l.employee}</td>
//               <td>{l.leave_type}</td>
//               <td>{l.start_date}</td>
//               <td>{l.end_date}</td>
//               <td>{l.status}</td>
//             </tr>
//           ))}
//         </tbody>

//       </table>

//     </div>
//   );
// }

// export default LeaveRequests;






import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function LeaveRequests() {

  const [leaves, setLeaves] = useState([]);
  const navigate=useNavigate();

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = () => {
    API.get("leaves/")
      .then(res => setLeaves(res.data))
      .catch(err => console.log(err));
  };

  // ✅ APPROVE / REJECT
  const updateStatus = (id, newStatus) => {
    API.patch(`leaves/${id}/`, { status: newStatus })
      .then(() => {
        alert(`Leave ${newStatus} ✅`);
        fetchLeaves();
      })
      .catch(err => console.log(err.response?.data));
  };

  return (
    <div className="container mt-4">

      <h3>Leave Requests</h3>

      <table className="table table-bordered mt-3">

        <thead>
          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            <th>Actions</th> {/* 🔥 NEW */}
          </tr>
        </thead>

        <tbody>
          {leaves.map(l => (
            <tr key={l.id}>
              <td>{l.employee_name}</td>
              <td>{l.leave_type_name}</td>
              <td>{l.start_date}</td>
              <td>{l.end_date}</td>

              <td>
                <span className={
                  l.status === "Approved" ? "text-success" :
                    l.status === "Rejected" ? "text-danger" :
                      "text-warning"
                }>
                  {l.status}
                </span>
              </td>

              <td>
                {l.status === "Pending" && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => updateStatus(l.id, "Approved")}
                    >
                      Approve
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => updateStatus(l.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>

            </tr>
          ))}
        </tbody>

      </table>
      <button
        className="btn btn-secondary mt-3 mb-5"
        onClick={() => navigate("/admin/dashboard")}
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default LeaveRequests;