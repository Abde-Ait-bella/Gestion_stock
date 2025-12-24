import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>🏪 Système de Gestion de Stock</h1>
        <p>Gérez vos clients, produits et achats efficacement</p>
      </div>

      <div className="features">
        <Link to="/clients" className="feature-card">
          <div className="feature-icon">👥</div>
          <h3>Gestion des Clients</h3>
          <p>Ajoutez, modifiez et gérez vos clients</p>
        </Link>

        <Link to="/produits" className="feature-card">
          <div className="feature-icon">📦</div>
          <h3>Gestion des Produits</h3>
          <p>Gérez votre inventaire et suivez les stocks</p>
        </Link>

        <Link to="/achats" className="feature-card">
          <div className="feature-icon">🛒</div>
          <h3>Gestion des Achats</h3>
          <p>Enregistrez et suivez les achats</p>
        </Link>
      </div>
    </div>
  );
}

export default Home;
