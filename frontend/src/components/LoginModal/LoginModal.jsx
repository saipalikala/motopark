import { useState } from "react";
import "./LoginModal.css";

const API = "http://localhost:5000/api/users";

const LoginModal = ({ open, onClose }) => {

  const [isRegister, setIsRegister] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!open) return null;

  const handleSubmit = async () => {

    try {

      const url = isRegister
        ? `${API}/register`
        : `${API}/login`;

      const body = isRegister
        ? { name, email, password }
        : { email, password };

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      if (!isRegister) {

        localStorage.setItem("userToken", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        alert("Login successful!");

        onClose();
      } else {

        alert("Registration successful! Please login.");
        setIsRegister(false);

      }

    } catch (err) {

      console.error(err);
      alert("Server error");

    }

  };

  return (
    <div className="login-backdrop" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>

        <h3>{isRegister ? "Register" : "Login"}</h3>

        {isRegister && (
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {isRegister ? "Register" : "Login"}
        </button>

        <p
          style={{ cursor: "pointer", marginTop: "10px" }}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login"
            : "Create an account"}
        </p>

      </div>
    </div>
  );
};

export default LoginModal;