const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const ENDPOINTS = {
  builds: {
    getAll: (page = 0, filters = {}) => {
      const params = new URLSearchParams({ page });
      for (const [key, value] of Object.entries(filters)) {
        if (value !== 'all' && value != null && value !== '') params.set(key, value);
      }
      return `${API_BASE_URL}/builds?${params}`;
    },
    getOne: (id) => `${API_BASE_URL}/builds/${id}`, // GET
    create: `${API_BASE_URL}/builds`, // POST
    vote: (id) => `${API_BASE_URL}/builds/vote/${id}`, // PATCH
    delete: (id) => `${API_BASE_URL}/builds/${id}`, // DELETE
  },
  images: {
    saveImage: `${API_BASE_URL}/images`, // POST
  },
};
