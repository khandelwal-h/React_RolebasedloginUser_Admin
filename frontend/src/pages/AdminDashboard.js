import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dataList, setDataList] = useState([]);
  const [enquiries, setEnquiries] = useState([]); // 🔹 New state for enquiries

  const navigate = useNavigate();

  useEffect(() => {
    // Fetch users
    fetch("http://localhost:5000/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log("Error fetching users:", err));

    // Fetch data
    fetch("http://localhost:5000/data")
      .then(res => res.json())
      .then(data => setDataList(data))
      .catch(err => console.log("Error fetching data:", err));

    // Fetch enquiries
    fetch("http://localhost:5000/enquiries") // 🔹 Endpoint for enquiries
      .then(res => res.json())
      .then(data => setEnquiries(data))
      .catch(err => console.log("Error fetching enquiries:", err));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const addData = async () => {
    if (!title || !description) return alert("Fill all fields");

    try {
      const res = await fetch("http://localhost:5000/add-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description })
      });

      if (res.ok) {
        setDataList([...dataList, { title, description }]);
        setTitle("");
        setDescription("");
      }
    } catch (err) {
      console.log("Error adding data:", err);
      alert("Error adding data");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "1000px", margin: "auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 style={{ color: "#4facfe" }}>Admin Dashboard</h2>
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

      {/* Add Data */}
      <div style={{ marginTop: "20px" }}>
        <h3>Add Data</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <button onClick={addData} style={{
          padding: "10px 20px",
          background: "#43e97b",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}>
          Add
        </button>
      </div>

      {/* Data List */}
      <h3 style={{ marginTop: "30px" }}>Data</h3>
      {dataList.length === 0 && <p>No data available</p>}
      {dataList.map((d, i) => (
        <div key={i} style={{ padding: "10px", border: "1px solid #ccc", marginBottom: "10px", borderRadius: "6px" }}>
          <h4>{d.title}</h4>
          <p>{d.description}</p>
        </div>
      ))}

      {/* Users */}
      <h3 style={{ marginTop: "30px" }}>Users</h3>
      {users.length === 0 && <p>No users found</p>}
      {users.map(u => (
        <p key={u._id}>{u.name} - {u.email}</p>
      ))}

      {/* Enquiries */}
      <h3 style={{ marginTop: "30px", color: "#4facfe" }}>User Enquiries</h3>
      {enquiries.length === 0 && <p>No enquiries submitted yet</p>}
      {enquiries.map(e => (
        <div key={e._id} style={{ padding: "10px", border: "1px solid #ccc", marginBottom: "10px", borderRadius: "6px" }}>
          <p><strong>Name:</strong> {e.name}</p>
          <p><strong>Email:</strong> {e.email}</p>
          <p><strong>Mobile:</strong> {e.mobile}</p>
          <p><strong>Message:</strong> {e.message}</p>
          <p><small><em>Submitted on: {new Date(e.createdAt).toLocaleString()}</em></small></p>
        </div>
      ))}
    </div>
  );
}