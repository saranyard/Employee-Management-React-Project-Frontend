import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";
function DailyUpdates() {

    const [updates, setUpdates] = useState([]);
    const navigate=useNavigate();

    useEffect(() => {
        API.get("daily-updates/")
            .then(res => setUpdates(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="container mt-4">

            <h3>Daily Work Updates</h3>

            <table className="table table-bordered mt-3">

                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Date</th>
                        <th>Task</th>
                        <th>Hours</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {updates.map(u => (
                        <tr key={u.id}>
                            <td>{u.employee_name}</td>
                            <td>{u.date}</td>
                            <td>{u.task}</td>
                            <td>{u.hours_worked}</td>
                            <td>{u.status}</td>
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

export default DailyUpdates;