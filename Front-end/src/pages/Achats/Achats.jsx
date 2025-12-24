import { useState, useEffect } from 'react';
import { achatApi, clientApi, produitApi } from '../../api';
import './Achats.css';

function Achats() {
  const [achats, setAchats] = useState([]);
  const [clients, setClients] = useState([]);
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterId, setFilterId] = useState('');
  const [formData, setFormData] = useState({
    clientId: '',
    produitId: '',
    quantite: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [achatsRes, clientsRes, produitsRes] = await Promise.all([
        achatApi.getAll(),
        clientApi.getAll(),
        produitApi.getAll(),
      ]);
      setAchats(achatsRes.data);
      setClients(clientsRes.data);
      setProduits(produitsRes.data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des données');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAchats = async () => {
    try {
      setLoading(true);
      const response = await achatApi.getAll();
      setAchats(response.data);
    } catch (err) {
      setError('Erreur lors du chargement des achats');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    if (filterType === 'all' || !filterId) {
      fetchAchats();
      return;
    }

    try {
      setLoading(true);
      let response;
      if (filterType === 'client') {
        response = await achatApi.getByClient(filterId);
      } else {
        response = await achatApi.getByProduit(filterId);
      }
      setAchats(response.data);
    } catch (err) {
      setError('Erreur lors du filtrage des achats');
      console.error(err);
    } finally {
      setLoading(false);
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
        clientId: parseInt(formData.clientId),
        produitId: parseInt(formData.produitId),
        quantite: parseInt(formData.quantite),
      };
      await achatApi.create(data);
      fetchData();
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création de l\'achat');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet achat ?')) {
      try {
        await achatApi.delete(id);
        fetchAchats();
      } catch (err) {
        setError('Erreur lors de la suppression de l\'achat');
        console.error(err);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      clientId: '',
      produitId: '',
      quantite: '',
    });
    setShowForm(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getSelectedProduit = () => {
    return produits.find((p) => p.id === parseInt(formData.produitId));
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="achats-page">
      <div className="page-header">
        <h1>🛒 Gestion des Achats</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✖ Fermer' : '➕ Nouvel Achat'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filters-container">
        <div className="filter-group">
          <label>Filtrer par:</label>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">Tous les achats</option>
            <option value="client">Par client</option>
            <option value="produit">Par produit</option>
          </select>
        </div>

        {filterType === 'client' && (
          <div className="filter-group">
            <label>Client:</label>
            <select value={filterId} onChange={(e) => setFilterId(e.target.value)}>
              <option value="">Sélectionner un client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.nom} {client.prenom}
                </option>
              ))}
            </select>
          </div>
        )}

        {filterType === 'produit' && (
          <div className="filter-group">
            <label>Produit:</label>
            <select value={filterId} onChange={(e) => setFilterId(e.target.value)}>
              <option value="">Sélectionner un produit</option>
              {produits.map((produit) => (
                <option key={produit.id} value={produit.id}>
                  {produit.nom}
                </option>
              ))}
            </select>
          </div>
        )}

        <button className="btn btn-primary" onClick={handleFilter}>
          🔍 Filtrer
        </button>
        <button className="btn btn-secondary" onClick={fetchAchats}>
          🔄 Réinitialiser
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>➕ Nouvel Achat</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="clientId">Client</label>
                <select
                  id="clientId"
                  name="clientId"
                  value={formData.clientId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Sélectionner un client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.nom} {client.prenom} - {client.email}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="produitId">Produit</label>
                <select
                  id="produitId"
                  name="produitId"
                  value={formData.produitId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Sélectionner un produit</option>
                  {produits.map((produit) => (
                    <option key={produit.id} value={produit.id}>
                      {produit.nom} - {produit.prix?.toFixed(2)} € (Stock: {produit.quantiteStock})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="quantite">Quantité</label>
                <input
                  type="number"
                  id="quantite"
                  name="quantite"
                  min="1"
                  max={getSelectedProduit()?.quantiteStock || 999}
                  value={formData.quantite}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Prix Total Estimé</label>
                <div className="price-preview">
                  {formData.produitId && formData.quantite
                    ? `${(getSelectedProduit()?.prix * parseInt(formData.quantite) || 0).toFixed(2)} €`
                    : '0.00 €'}
                </div>
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-success">
                💾 Créer l'achat
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="achats-list">
        {achats.length === 0 ? (
          <div className="no-data">Aucun achat trouvé</div>
        ) : (
          achats.map((achat) => (
            <div key={achat.id} className="achat-card">
              <div className="achat-header">
                <span className="achat-id">#{achat.id}</span>
                <span className="achat-date">{formatDate(achat.dateAchat)}</span>
              </div>
              <div className="achat-body">
                <div className="achat-info">
                  <div className="info-item">
                    <span className="label">👤 Client:</span>
                    <span className="value">{achat.clientNom}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">📦 Produit:</span>
                    <span className="value">{achat.produitNom}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">📊 Quantité:</span>
                    <span className="value">{achat.quantite}</span>
                  </div>
                </div>
                <div className="achat-total">
                  <span className="total-label">Total</span>
                  <span className="total-value">{achat.prixTotal?.toFixed(2)} €</span>
                </div>
              </div>
              <div className="achat-actions">
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(achat.id)}
                >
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

export default Achats;
