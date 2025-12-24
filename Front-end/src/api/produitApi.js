import axiosInstance from './axiosConfig';

const produitApi = {
  // Récupérer tous les produits
  getAll: () => axiosInstance.get('/produits'),

  // Récupérer un produit par ID
  getById: (id) => axiosInstance.get(`/produits/${id}`),

  // Récupérer les produits par catégorie
  getByCategorie: (categorie) => axiosInstance.get(`/produits/categorie/${categorie}`),

  // Rechercher des produits par nom
  search: (nom) => axiosInstance.get('/produits/search', { params: { nom } }),

  // Récupérer les produits avec stock faible
  getLowStock: (seuil = 10) => axiosInstance.get('/produits/low-stock', { params: { seuil } }),

  // Créer un nouveau produit
  create: (produitData) => axiosInstance.post('/produits', produitData),

  // Mettre à jour un produit
  update: (id, produitData) => axiosInstance.put(`/produits/${id}`, produitData),

  // Mettre à jour le stock d'un produit
  updateStock: (id, quantite) => axiosInstance.patch(`/produits/${id}/stock`, null, { params: { quantite } }),

  // Supprimer un produit
  delete: (id) => axiosInstance.delete(`/produits/${id}`),
};

export default produitApi;
