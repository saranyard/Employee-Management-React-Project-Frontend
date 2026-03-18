// import { useState, useEffect } from "react";
// import API from "../../services/api";
// import { useNavigate } from "react-router-dom";


// function ApplyLeave() {
//     const [leaveType, setLeaveType] = useState("");
//     const [leaveTypes, setLeaveTypes] = useState([]);
//     const [startDate, setStartDate] = useState("");
//     const [endDate, setEndDate] = useState("");
//     const [reason, setReason] = useState("");
//     const navigate = useNavigate();


//     useEffect(() => {
//         API.get("leave-types/").then((res) => setLeaveTypes(res.data));
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             await API.post("leaves/", {
//                 leave_type: leaveType,
//                 start_date: startDate,
//                 end_date: endDate,
//                 reason,
//             });
//             alert("Leave Applied Successfully! Status is Pending.");
//         } catch (err) {
//             console.error(err.response.data);
//             alert("Error applying leave");
//         }
//     };

//     return (
//         <div className="container mt-4">
//             <h3>Apply Leave</h3>
//             <form onSubmit={handleSubmit} className="mt-3">
//                 <select
//                     className="form-control mb-3"
//                     value={leaveType}
//                     onChange={(e) => setLeaveType(e.target.value)}
//                 >
//                     <option value="">Select Leave Type</option>
//                     {leaveTypes.map((lt) => (
//                         <option key={lt.id} value={lt.id}>
//                             {lt.name}
//                         </option>
//                     ))}
//                 </select>

//                 <input
//                     type="date"
//                     className="form-control mb-3"
//                     value={startDate}
//                     onChange={(e) => setStartDate(e.target.value)}
//                 />

//                 <input
//                     type="date"
//                     className="form-control mb-3"
//                     value={endDate}
//                     onChange={(e) => setEndDate(e.target.value)}
//                 />

//                 <textarea
//                     className="form-control mb-3"
//                     placeholder="Reason"
//                     value={reason}
//                     onChange={(e) => setReason(e.target.value)}
//                 />

//                 <button className="btn btn-primary">Apply</button>
//             </form>

// <br />
//             <button
//                 className="btn btn-secondary mb-3"
//                 onClick={() => navigate("/employee/dashboard")}
//             >
//                 ← Back to Dashboard
//             </button>

//         </div>


//     );
// }

// export default ApplyLeave;










// with date validation 
// import { useState, useEffect } from "react";
// import API from "../../services/api";
// import { useNavigate } from "react-router-dom";

// function ApplyLeave() {
//     const [leaveType, setLeaveType] = useState("");
//     const [leaveTypes, setLeaveTypes] = useState([]);
//     const [startDate, setStartDate] = useState("");
//     const [endDate, setEndDate] = useState("");
//     const [reason, setReason] = useState("");
//     const navigate = useNavigate();

//     useEffect(() => {
//         API.get("leave-types/")
//             .then((res) => setLeaveTypes(res.data))
//             .catch(err => console.log(err));
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         // 🔥 Validation: End date should not be before start date
//         if (endDate < startDate) {
//             alert("End date cannot be before start date");
//             return;
//         }

//         try {
//             await API.post("leaves/", {
//                 leave_type: leaveType,
//                 start_date: startDate,
//                 end_date: endDate,
//                 reason,
//             });

//             alert("Leave Applied Successfully! Status is Pending.");

//             // ✅ Clear form
//             setLeaveType("");
//             setStartDate("");
//             setEndDate("");
//             setReason("");

//         } catch (err) {
//             console.error(err.response?.data);
//             alert("Error applying leave");
//         }
//     };

//     return (
//         <div className="container mt-4">
//             <h3>Apply Leave</h3>

//             <form onSubmit={handleSubmit} className="mt-3">

//                 {/* Leave Type */}
//                 <select
//                     className="form-control mb-3"
//                     value={leaveType}
//                     onChange={(e) => setLeaveType(e.target.value)}
//                 >
//                     <option value="">Select Leave Type</option>
//                     {leaveTypes.map((lt) => (
//                         <option key={lt.id} value={lt.id}>
//                             {lt.name}
//                         </option>
//                     ))}
//                 </select>

//                 {/* Start Date */}
//                 <input
//                     type="date"
//                     className="form-control mb-3"
//                     value={startDate}
//                     onChange={(e) => setStartDate(e.target.value)}
//                 />

//                 {/* End Date */}
//                 <input
//                     type="date"
//                     className="form-control mb-3"
//                     value={endDate}
//                     min={startDate}   // 🔥 prevents selecting earlier date
//                     onChange={(e) => setEndDate(e.target.value)}
//                 />

//                 {/* Reason */}
//                 <textarea
//                     className="form-control mb-3"
//                     placeholder="Reason"
//                     value={reason}
//                     onChange={(e) => setReason(e.target.value)}
//                 />

//                 <button className="btn btn-primary w-100">Apply</button>
//             </form>

//             <br />

//             {/* Back Button */}
//             <button
//                 className="btn btn-secondary mb-3"
//                 onClick={() => navigate("/employee/dashboard")}
//             >
//                 ← Back to Dashboard
//             </button>
//         </div>
//     );
// }

// export default ApplyLeave;







// final 
import { useState, useEffect } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function ApplyLeave() {
    const [leaveType, setLeaveType] = useState("");
    const [leaveTypes, setLeaveTypes] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [reason, setReason] = useState("");

    const navigate = useNavigate();

    // 🔥 Get today's date
    const today = new Date().toISOString().split("T")[0];

    useEffect(() => {
        API.get("leave-types/")
            .then((res) => setLeaveTypes(res.data))
            .catch((err) => console.log(err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // ✅ Required validation
        if (!leaveType || !startDate || !endDate || !reason) {
            alert("All fields are required");
            return;
        }

        // ✅ Start date validation
        if (startDate < today) {
            alert("Start date cannot be in the past");
            return;
        }

        // ✅ End date validation
        if (endDate < startDate) {
            alert("End date cannot be before start date");
            return;
        }

        try {
            await API.post("leaves/", {
                leave_type: leaveType,
                start_date: startDate,
                end_date: endDate,
                reason: reason,
            });

            alert("Leave Applied Successfully! Status is Pending.");

            // ✅ Clear form
            setLeaveType("");
            setStartDate("");
            setEndDate("");
            setReason("");

        } catch (err) {
            console.log(err.response?.data);  // 🔥 debug backend error
            alert("Error applying leave");
        }
    };

    return (
        <div className="container mt-4">
            <h3>Apply Leave</h3>

            <form onSubmit={handleSubmit} className="mt-3">

                {/* Leave Type */}
                <select
                    className="form-control mb-3"
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                >
                    <option value="">Select Leave Type</option>
                    {leaveTypes.map((lt) => (
                        <option key={lt.id} value={lt.id}>
                            {lt.name}
                        </option>
                    ))}
                </select>

                {/* Start Date */}
                <input
                    type="date"
                    className="form-control mb-3"
                    value={startDate}
                    min={today}   // 🔥 no past date
                    onChange={(e) => setStartDate(e.target.value)}
                />

                {/* End Date */}
                <input
                    type="date"
                    className="form-control mb-3"
                    value={endDate}
                    min={startDate || today}   // 🔥 cannot be before start
                    onChange={(e) => setEndDate(e.target.value)}
                />

                {/* Reason */}
                <textarea
                    className="form-control mb-3"
                    placeholder="Reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                />

                <button className="btn btn-primary w-100">Apply</button>
            </form>

            <br />

            {/* Back Button */}
            <button
                className="btn btn-secondary"
                onClick={() => navigate("/employee/dashboard")}
            >
                ← Back to Dashboard
            </button>
        </div>
    );
}

export default ApplyLeave;