import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup"; // 👈 import
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> {/* 👈 ADD THIS */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="user-dashboard"element={<UserDashboard/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;