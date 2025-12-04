import { Link } from "react-router-dom";
import "../styles.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navButton">Home</Link>
      <Link to="/profile" className="navButton">Profile</Link>
      <Link to="/modify" className="navButton">Modify</Link>
    </nav>
  );
}
