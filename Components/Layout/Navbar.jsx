import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { token, logout } =
    useAuth();

  if (!token) return null;

  return (
    <nav className="navbar">
      <h2>WanderLog</h2>

      <div>
        <Link to="/">Explore</Link>

        <Link to="/bucketlist">
          Bucket List
        </Link>

        <button onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;