import { useState, useEffect } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";


function MyLeaves() {
    const [leaves, setLeaves] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        API.get("leaves/").then((res) => setLeaves(res.data));
    }, []);

    return (
        <div className="container mt-4">
            <h3>My Leaves</h3>
            <table className="table">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Reason</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {leaves.map((leave) => (
                        <tr key={leave.id}>
                            <td>{leave.leave_type_name || leave.leave_type}</td>
                            <td>{leave.start_date}</td>
                            <td>{leave.end_date}</td>
                            <td>{leave.reason}</td>
                            <td>{leave.status}</td>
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

export default MyLeaves;