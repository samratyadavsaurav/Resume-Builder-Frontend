// import axios from 'axios'

// const api = axios.create({
//   baseURL: import.meta.env.VITE_BASE_URL
// })

// export default api;


import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL
})

// ⭐ Yeh part missing tha: Interceptor
// Har request jane se pehle check karega ki localStorage mein token hai ya nahi
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // Token nikalna
    if (token) {
      // Header mein token add karna
      config.headers.Authorization = `Bearer ${token}`; 
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;