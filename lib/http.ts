import axios from 'axios';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BASE_URL,
});

// api.interceptors.request.use(async (config) => {
//   //   const token = await getToken('access_token');
//   //   if (token) config.headers.Authorization = `Bearer ${token}`;

//   return config;
// });

export default api;
