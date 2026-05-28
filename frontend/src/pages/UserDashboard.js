import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [dataList, setDataList] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    // Sirf data fetch karna
    fetch("http://localhost:5000/data")
      .then(res => res.json())
      .then(data => setDataList(data))
      .catch(err => console.log("Error fetching data:", err));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user"); // agar localStorage me user save hai
    navigate("/");
  };

  const handleEnquirySubmit = async (e) => {
  e.preventDefault();

  if (!name || !email || !mobile || !message) return alert("Fill all fields");

  try {
    const res = await fetch("http://localhost:5000/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, mobile, message })
    });

    const data = await res.json();
    alert(data.msg);
    setName(""); setEmail(""); setMobile(""); setMessage("");
  } catch (err) {
    console.log(err);
    alert("Error submitting enquiry");
  }
};

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 style={{ color: "#4facfe" }}>User Dashboard</h2>
        <button
          onClick={handleLogout}
          style={{
            background: "red",
            color: "#fff",
            padding: "8px 15px",
            border: "none",
            borderRadius: "6px"
          }}
        >
          Logout
        </button>
      </div>

      {/* Data List */}
      <h3 style={{ marginTop: "30px" }}>Data</h3>
      {dataList.length === 0 && <p>No data available</p>}
      {dataList.map((d, i) => (
        <div
          key={i}
          style={{
            marginBottom: "20px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px"
          }}
        >
          <h4>{d.title}</h4>
          <p>{d.description}</p>
        </div>
      ))}

      {/* Enquiry Form */}
      <h3 style={{ marginTop: "40px", color: "#4facfe" }}>Enquiry Form</h3>
      <form
        onSubmit={handleEnquirySubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px"
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <input
          type="tel"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", resize: "none" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            background: "#43e97b",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Submit Enquiry
        </button>
      </form>
    </div>
  );
}