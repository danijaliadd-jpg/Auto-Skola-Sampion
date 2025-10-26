import { Link } from "react-router-dom";
import "../styles/header.css";

export default function Header() {
  return (
    <header className="header">
      <h1 className="logo">Auto Škola Šampion</h1>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><Link to="/tests">Tests</Link></li>
          <li><Link to="/schedule">Schedule</Link></li>
        </ul>
      </nav>
    </header>
  );
}
