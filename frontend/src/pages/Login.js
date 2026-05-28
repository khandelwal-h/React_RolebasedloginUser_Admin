import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok || data._id) {
        // save user in localStorage
        localStorage.setItem("user", JSON.stringify(data));

        // 🔹 Redirect based on role
        if (data.role === "admin") {
          navigate("/admin");          // AdminDashboard
        } else {
          navigate("/user-dashboard"); // Normal user dashboard
        }
      } else {
        alert(data.msg || "Invalid Login");
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #4facfe, #00f2fe)"
    }}>
      <div style={{
        background: "#fff",
        padding: "40px",
        width: "320px",
        borderRadius: "10px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        textAlign: "center"
      }}>
        <h2 style={{ marginBottom: "20px" }}>Welcome Back 👋</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", margin: "10px 0", border: "1px solid #ccc", borderRadius: "6px", outline: "none" }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", margin: "10px 0", border: "1px solid #ccc", borderRadius: "6px", outline: "none" }}
        />

        <button
          onClick={handleLogin}
          style={{ width: "100%", padding: "10px", background: "#4facfe", color: "#fff", border: "none", borderRadius: "6px", marginTop: "10px", cursor: "pointer" }}
        >
          Login
        </button>

        <p style={{ marginTop: "15px" }}>
          New User? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}