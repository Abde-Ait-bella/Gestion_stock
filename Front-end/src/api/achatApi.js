import axiosInstance from './axiosConfig';

const achatApi = {
  // Récupérer tous les achats
  getAll: () => axiosInstance.get('/achats'),

  // Récupérer un achat par ID
  getById: (id) => axiosInstance.get(`/achats/${id}`),

  // Récupérer les achats d'un client
  getByClient: (clientId) => axiosInstance.get(`/achats/client/${clientId}`),

  // Récupérer les achats d'un produit
  getByProduit: (produitId) => axiosInstance.get(`/achats/produit/${produitId}`),

  // Créer un nouvel achat
  create: (achatData) => axiosInstance.post('/achats', achatData),

  // Supprimer un achat
  delete: (id) => axiosInstance.delete(`/achats/${id}`),
};

export default achatApi;
