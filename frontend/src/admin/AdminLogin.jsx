import { useState } from "react";
import { loginAdmin } from "@/api/auth";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await loginAdmin(email,password);

      localStorage.setItem("adminToken",data.token);

      navigate("/admin");

    } catch(err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>

      <h2>Admin Login</h2>

      {error && <p>{error}</p>}

      <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button type="submit">Login</button>

    </form>
  );
}