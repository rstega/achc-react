// Header.jsx
import log from '../Header/image/logo/achc 1.png';
const Header = () => {
  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">
          <a href="#">
          <img src={log} alt="ACHC Logo" />
        </a>
        </div>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Programs</a></li>
          <li><a href="#">Gallery</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Get Involved</a></li>
          <li><a href="#">Downloads</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;