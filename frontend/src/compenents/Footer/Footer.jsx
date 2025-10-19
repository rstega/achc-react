// Footer.jsx

import log from '../Header/image/logo/achc 1.png';
import { FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaTelegram } from 'react-icons/fa';
const Footer = () => (
  <footer className="org-footer">
    <div className="footer-section">
      <div className="footer-logo">
        <img src={log} alt="ACHC Logo" className="logo-image" />
         <div className="social-icons">
          <a href="#" aria-label="Facebook"><FaFacebook /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="Pinterest"><FaPinterest /></a>
          <a href="#" aria-label="Telegram"><FaTelegram /></a>
        </div>
      </div>

      <div className="footer-links">
        <h3>Where to?</h3>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Programs</a></li>
          <li><a href="#">Gallery</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Get Involved</a></li>
          <li><a href="#">Downloads</a></li>
        </ul>
      </div>

      <div className="footer-contact">
        <h3>Contact</h3>
        <p>Sahle Selase Haileselase Building</p>
        <p>1st Floor 112/15 (in front of Addis Ababa Stadium)</p>
        <p><a href="mailto:mail@achc.et">mail@achc.et</a></p>
        <p><a href="tel:+251930239292">+251 930 239 292</a></p>
      </div>
    </div>
  </footer>
);

export default Footer;


// Footer.jsx
//import { FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaTelegram } from 'react-icons/fa';


  
        // <div className="social-icons">
        //   <a href="#" aria-label="Facebook"><FaFacebook /></a>
        //   <a href="#" aria-label="Twitter"><FaTwitter /></a>
        //   <a href="#" aria-label="Instagram"><FaInstagram /></a>
        //   <a href="#" aria-label="Pinterest"><FaPinterest /></a>
        //   <a href="#" aria-label="Telegram"><FaTelegram /></a>
        // </div>
     
      

