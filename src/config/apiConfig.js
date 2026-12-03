const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const ENDPOINTS = {
  builds: {
    getAll: `api.roocbuilds.com/api/v1/builds`, 
    getOne: (id) => `api.roocbuilds.com/api/v1/builds/${id}`, 
    create: `api.roocbuilds.com/api/v1/builds`, 
    vote: (id) => `api.roocbuilds.com/api/v1/builds/vote/${id}`, 
    delete: (id) => `api.roocbuilds.com/api/v1/builds/${id}`, 
  },
  images: {
    saveImage: `api.roocbuilds.com/api/v1/images`, // POST
  },
};
