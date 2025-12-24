import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">📦 Gestion de Stock</Link>
      </div>
      <ul className="navbar-menu">
        <li>
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            🏠 Accueil
          </Link>
        </li>
        <li>
          <Link to="/clients" className={isActive('/clients') ? 'active' : ''}>
            👥 Clients
          </Link>
        </li>
        <li>
          <Link to="/produits" className={isActive('/produits') ? 'active' : ''}>
            📦 Produits
          </Link>
        </li>
        <li>
          <Link to="/achats" className={isActive('/achats') ? 'active' : ''}>
            🛒 Achats
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
