import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminLogin() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try {
      const res = await API.post("login/", {
        username,
        password
      });

      localStorage.setItem("token", res.data.access);

      navigate("/admin/dashboard");

    } catch (error) {
      alert("Invalid credentials");
    }

  };

  return (
    <div className="container mt-5">

      <h3>Admin Login</h3>

      <form onSubmit={handleLogin}>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary">Login</button>

      </form>

    </div>
  );
}

export default AdminLogin;