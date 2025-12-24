import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Clients from './pages/Clients/Clients';
import Produits from './pages/Produits/Produits';
import Achats from './pages/Achats/Achats';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/produits" element={<Produits />} />
            <Route path="/achats" element={<Achats />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© 2024 Gestion de Stock - Tous droits réservés</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
