import { useState, useEffect } from 'react';
import { produitApi } from '../../api';
import './Produits.css';

function Produits() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduit, setEditingProduit] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategorie, setFilterCategorie] = useState('');
  const [showLowStock, setShowLowStock] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    prix: '',
    quantiteStock: '',
    categorie: '',
  });

  const categories = ['Électronique', 'Vêtements', 'Alimentation', 'Maison', 'Sport', 'Autre'];

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      setLoading(true);
      const response = await produitApi.getAll();
      setProduits(response.data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des produits');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchProduits();
      return;
    }
    try {
      setLoading(true);
      const response = await produitApi.search(searchTerm);
      setProduits(response.data);
    } catch (err) {
      setError('Erreur lors de la recherche');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterCategorie = async (categorie) => {
    setFilterCategorie(categorie);
    if (!categorie) {
      fetchProduits();
      return;
    }
    try {
      setLoading(true);
      const response = await produitApi.getByCategorie(categorie);
      setProduits(response.data);
    } catch (err) {
      setError('Erreur lors du filtrage par catégorie');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLowStock = async () => {
    setShowLowStock(!showLowStock);
    if (!showLowStock) {
      try {
        setLoading(true);
        const response = await produitApi.getLowStock(10);
        setProduits(response.data);
      } catch (err) {
        setError('Erreur lors du chargement des produits en rupture');
        console.error(err);
      } finally {
        setLoading(false);
      }
    } else {
      fetchProduits();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        prix: parseFloat(formData.prix),
        quantiteStock: parseInt(formData.quantiteStock),
      };
      if (editingProduit) {
        await produitApi.update(editingProduit.id, data);
      } else {
        await produitApi.create(data);
      }
      fetchProduits();
      resetForm();
    } catch (err) {
      setError('Erreur lors de la sauvegarde du produit');
      console.error(err);
    }
  };

  const handleEdit = (produit) => {
    setEditingProduit(produit);
    setFormData({
      nom: produit.nom,
      description: produit.description || '',
      prix: produit.prix.toString(),
      quantiteStock: produit.quantiteStock.toString(),
      categorie: produit.categorie || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await produitApi.delete(id);
        fetchProduits();
      } catch (err) {
        setError('Erreur lors de la suppression du produit');
        console.error(err);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      description: '',
      prix: '',
      quantiteStock: '',
      categorie: '',
    });
    setEditingProduit(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="produits-page">
      <div className="page-header">
        <h1>📦 Gestion des Produits</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✖ Fermer' : '➕ Nouveau Produit'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filters-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn btn-primary" onClick={handleSearch}>
            🔍 Rechercher
          </button>
        </div>
        <div className="filter-box">
          <select
            value={filterCategorie}
            onChange={(e) => handleFilterCategorie(e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button
            className={`btn ${showLowStock ? 'btn-danger' : 'btn-warning'}`}
            onClick={handleLowStock}
          >
            ⚠️ {showLowStock ? 'Voir tous' : 'Stock faible'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>{editingProduit ? '✏️ Modifier Produit' : '➕ Nouveau Produit'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="nom">Nom du produit</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="categorie">Catégorie</label>
                <select
                  id="categorie"
                  name="categorie"
                  value={formData.categorie}
                  onChange={handleInputChange}
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="prix">Prix (€)</label>
                <input
                  type="number"
                  id="prix"
                  name="prix"
                  step="0.01"
                  min="0"
                  value={formData.prix}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="quantiteStock">Quantité en stock</label>
                <input
                  type="number"
                  id="quantiteStock"
                  name="quantiteStock"
                  min="0"
                  value={formData.quantiteStock}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group full-width">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-success">
                {editingProduit ? '💾 Mettre à jour' : '💾 Créer'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="products-grid">
        {produits.length === 0 ? (
          <div className="no-data">Aucun produit trouvé</div>
        ) : (
          produits.map((produit) => (
            <div key={produit.id} className={`product-card ${produit.quantiteStock < 10 ? 'low-stock' : ''}`}>
              <div className="product-header">
                <h3>{produit.nom}</h3>
                <span className="product-category">{produit.categorie || 'Non catégorisé'}</span>
              </div>
              <p className="product-description">{produit.description || 'Pas de description'}</p>
              <div className="product-info">
                <div className="product-price">{produit.prix?.toFixed(2)} €</div>
                <div className={`product-stock ${produit.quantiteStock < 10 ? 'low' : ''}`}>
                  Stock: {produit.quantiteStock}
                </div>
              </div>
              <div className="product-actions">
                <button className="btn btn-sm btn-warning" onClick={() => handleEdit(produit)}>
                  ✏️ Modifier
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(produit.id)}>
                  🗑️ Supprimer
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Produits;
