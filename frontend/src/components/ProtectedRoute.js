import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if(!user) return <Navigate to="/" replace />;

  if(role && user.role !== role){
    if(user.role === "admin") return <Navigate to="/admin" replace />;
   
  }

  return children;
}