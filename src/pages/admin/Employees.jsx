// import { useEffect, useState } from "react";
// import API from "../../services/api";
// import { useNavigate } from "react-router-dom";

// function Employees() {

//     const [employees, setEmployees] = useState([]);
//     const navigate = useNavigate();


//     useEffect(() => {
//         API.get("employees/")
//             .then(res => setEmployees(res.data))
//             .catch(err => console.log(err));
//     }, []);

//     return (
//         <div className="container mt-4">

//             <h3>Employees</h3>

//             <table className="table table-bordered mt-3">
//                 <thead>
//                     <tr>
//                         <th>Emp ID</th>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Department</th>
//                         <th>Designation</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {employees.map(emp => (
//                         <tr key={emp.id}>
//                             <td>{emp.emp_id}</td>
//                             <td>{emp.name}</td>
//                             <td>{emp.email}</td>
//                             <td>{emp.department}</td>
//                             <td>{emp.designation}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//             <button
//                 className="btn btn-secondary mb-3"
//                 onClick={() => navigate("/admin/dashboard")}
//             >
//                 ← Back to Dashboard
//             </button>
//         </div>
//     );
// }

// export default Employees;




import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";


function Employees() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [designations, setDesignations] = useState([]);

    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        gender: "Male",
        date_of_birth: "",
        hire_date: "",
        department: "",
        designation: "",
        salary: ""
    });

    // 🔄 Load data
    useEffect(() => {
        fetchEmployees();
        API.get("departments/").then(res => setDepartments(res.data));
        API.get("designations/").then(res => setDesignations(res.data));
    }, []);

    const fetchEmployees = () => {
        API.get("employees/")
            .then(res => setEmployees(res.data))
            .catch(err => console.log(err));
    };

    // 📝 Handle input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // ➕ CREATE + ✏️ UPDATE
    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId) {
            API.put(`employees/${editId}/`, formData)
                .then(() => {
                    alert("Employee Updated ✅");
                    fetchEmployees();
                    setEditId(null);
                })
                .catch(err => console.log(err.response?.data));
        } else {
            API.post("employees/", formData)
                .then(() => {
                    alert("Employee Added ✅");
                    fetchEmployees();
                })
                .catch(err => console.log(err.response?.data));
        }

        // reset form
        setFormData({
            name: "",
            email: "",
            phone: "",
            address: "",
            gender: "Male",
            date_of_birth: "",
            hire_date: "",
            department: "",
            designation: "",
            salary: ""
        });
    };

    // ✏️ Edit
    const handleEdit = (emp) => {
        setFormData({
            ...emp,
            department: emp.department,
            designation: emp.designation
        });
        setEditId(emp.id);
    };

    // 🗑️ Delete
    const handleDelete = (id) => {
        if (window.confirm("Are you sure?")) {
            API.delete(`employees/${id}/`)
                .then(() => {
                    alert("Deleted ✅");
                    fetchEmployees();
                })
                .catch(err => console.log(err));
        }
    };

    return (
        <div className="container mt-4">

            <h3>Employees</h3>

            {/* 🔥 FORM */}
            <h4>{editId ? "Edit Employee" : "Add Employee"}</h4>

            <form onSubmit={handleSubmit} className="mb-4">

                <div className="form-floating mb-3">
                    <input type="text" name="name" className="form-control"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange} />
                    <label>Name</label>
                </div>

                <div className="form-floating mb-3">
                    <input type="email" name="email" className="form-control"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange} />
                    <label>Email</label>
                </div>

                <div className="form-floating mb-3">
                    <input type="text" name="phone" className="form-control"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange} />
                    <label>Phone</label>
                </div>

                <div className="form-floating mb-3">
                    <input type="text" name="address" className="form-control"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange} />
                    <label>Address</label>
                </div>

                <div className="form-floating mb-3">
                    <select name="gender" className="form-control"
                        value={formData.gender}
                        onChange={handleChange}>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                    <label>Gender</label>
                </div>

                <div className="form-floating mb-3">
                    <input type="date" name="date_of_birth" className="form-control"
                        value={formData.date_of_birth}
                        onChange={handleChange} />
                    <label>Date of Birth</label>
                </div>

                <div className="form-floating mb-3">
                    <input type="date" name="hire_date" className="form-control"
                        value={formData.hire_date}
                        onChange={handleChange} />
                    <label>Hire Date</label>
                </div>

                {/* Department */}
                <div className="form-floating mb-3">
                    <select name="department" className="form-control"
                        value={formData.department}
                        onChange={handleChange}>
                        <option value="">Select Department</option>
                        {departments.map(dep => (
                            <option key={dep.id} value={dep.id}>{dep.name}</option>
                        ))}
                    </select>
                    <label>Department</label>
                </div>

                {/* Designation */}
                <div className="form-floating mb-3">
                    <select name="designation" className="form-control"
                        value={formData.designation}
                        onChange={handleChange}>
                        <option value="">Select Designation</option>
                        {designations.map(des => (
                            <option key={des.id} value={des.id}>{des.title}</option>
                        ))}
                    </select>
                    <label>Designation</label>
                </div>

                <div className="form-floating mb-3">
                    <input type="number" name="salary" className="form-control"
                        placeholder="Salary"
                        value={formData.salary}
                        onChange={handleChange} />
                    <label>Salary</label>
                </div>

                <button className="btn btn-primary w-100">
                    {editId ? "Update Employee" : "Add Employee"}
                </button>

            </form>

            {/* 📋 TABLE */}
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Emp ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id}>
                            <td>{emp.emp_id}</td>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.department_name}</td>
                            <td>{emp.designation_name}</td>

                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => handleEdit(emp)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(emp.id)}
                                >
                                    Delete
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

export default Employees;

