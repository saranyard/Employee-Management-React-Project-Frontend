import { useEffect, useState } from "react";
import API from "../../services/api";

function Departments() {

  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    API.get("departments/")
      .then(res => setDepartments(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container mt-4">

      <h3>Departments</h3>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>
          {departments.map(dep => (
            <tr key={dep.id}>
              <td>{dep.id}</td>
              <td>{dep.name}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Departments;