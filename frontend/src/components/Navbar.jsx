import { Link } from "react-router-dom";
import MobileNav from "./MobileNav";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Hack<span>Zen</span>'26
      </Link>
      <div className="navbar-desktop">
        <Link to="/register" className="btn btn-primary navbar-register-btn">
          Register Now
        </Link>
      </div>
      <div className="navbar-mobile">
        <MobileNav />
      </div>
    </nav>
  );
}

export default Navbar;
