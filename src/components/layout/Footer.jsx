import { Link } from 'react-router-dom';
import classes from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={classes.footer}>
      <div className={classes.container}>
        {/* Column 1 */}
        <div className={classes.column}>
          <h5>CUSTOMER SERVICES</h5>

          <Link to="/">Help & Contact Us</Link>
          <Link to="/">Returns & Refunds</Link>
          <Link to="/">Online Stores</Link>
          <Link to="/">Terms & Conditions</Link>
        </div>

        {/* Column 2 */}
        <div className={classes.column}>
          <h5>COMPANY</h5>

          <Link to="/">What We Do</Link>
          <Link to="/">Available Services</Link>
          <Link to="/">Latest Posts</Link>
          <Link to="/">FAQs</Link>
        </div>

        {/* Column 3 */}
        <div className={classes.column}>
          <h5>SOCIAL MEDIA</h5>

          <a href="#twitter">Twitter</a>
          <a href="#instagram">Instagram</a>
          <a href="#facebook">Facebook</a>
          <a href="#pinterest">Pinterest</a>
        </div>
      </div>

      <p className={classes.copyright}>
        Copyright © 2026 Boutique Shop
      </p>
    </footer>
  );
};

export default Footer;