import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function EmployeeProfile() {

  const [profile, setProfile] = useState({});
  const navigate = useNavigate();
  // 1 
  // useEffect(() => {
  //   API.get("employees/")
  //     .then(res => setProfile(res.data[0]))
  //     .catch(err => console.log(err));
  // }, []);


  // 3 
  // useEffect(() => {
  //   const empId = localStorage.getItem("emp_id");

  //   API.get("employees/")
  //     .then(res => {
  //       const emp = res.data.find(e => e.emp_id === empId); // ✅ filter
  //       setProfile(emp);
  //     })
  //     .catch(err => console.log(err));
  // }, []);




  // 4 
  // useEffect(() => {
  //   const empId = localStorage.getItem("emp_id");

  //   API.get("employees/")
  //     .then(res => {
  //       const emp = res.data.find(e => e.emp_id === empId);

  //       if (emp) {
  //         setProfile(emp);
  //       } else {
  //         console.error("Employee not found");
  //         setProfile({}); // fallback
  //       }
  //     })
  //     .catch(err => console.log(err));
  // }, []);


  // 2 
  // useEffect(() => {
  //   API.get("current_employee/")   // ✅ correct endpoint
  //     .then(res => setProfile(res.data))
  //     .catch(err => console.log(err));
  // }, []);





  // final 
  useEffect(() => {
    const empId = localStorage.getItem("emp_id");  // 🔥 get logged-in user

    API.get("employees/")
      .then(res => {
        const emp = res.data.find(e => e.emp_id === empId);

        if (emp) {
          setProfile(emp);
        } else {
          console.error("Employee not found");
          setProfile({});
        }
      })
      .catch(err => console.log(err));
  }, []);



  return (
    <div className="container mt-4">

      <h3>My Profile</h3>

      <table className="table table-bordered mt-3">

        <tbody>
          <tr>
            <th>Employee ID</th>
            <td>{profile?.emp_id}</td>
          </tr>

          <tr>
            <th>Name</th>
            <td>{profile?.name}</td>
          </tr>

          <tr>
            <th>Email</th>
            <td>{profile?.email}</td>
          </tr>

          <tr>
            <th>Phone</th>
            <td>{profile?.phone}</td>
          </tr>

          <tr>
            <th>Department</th>
            <td>{profile?.department_name}</td>
          </tr>

          <tr>
            <th>Designation</th>
            <td>{profile?.designation_name}</td>
          </tr>

          <tr>
            <th>Address</th>
            <td>{profile?.address}</td>
          </tr>

          <tr>
            <th>DOB</th>
            <td>{profile?.date_of_birth}</td>
          </tr>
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

export default EmployeeProfile;