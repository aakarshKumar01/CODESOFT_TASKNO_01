import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">JobBoard</Link>
      <nav className="nav-links">
        <Link to="/jobs">Browse Jobs</Link>
        {user && user.role === "employer" && <Link to="/employer">Dashboard</Link>}
        {user && user.role === "candidate" && <Link to="/candidate">Dashboard</Link>}
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}
        {user && (
          <button className="link-btn" onClick={handleLogout}>
            Logout ({user.name})
          </button>
        )}
      </nav>
    </header>
  );
}
