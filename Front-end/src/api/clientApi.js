import axiosInstance from './axiosConfig';

const clientApi = {
  // Récupérer tous les clients
  getAll: () => axiosInstance.get('/clients'),

  // Récupérer un client par ID
  getById: (id) => axiosInstance.get(`/clients/${id}`),

  // Créer un nouveau client
  create: (clientData) => axiosInstance.post('/clients', clientData),

  // Mettre à jour un client
  update: (id, clientData) => axiosInstance.put(`/clients/${id}`, clientData),

  // Supprimer un client
  delete: (id) => axiosInstance.delete(`/clients/${id}`),
};

export default clientApi;
