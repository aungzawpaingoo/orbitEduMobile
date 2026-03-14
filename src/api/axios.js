// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const API = axios.create({
//    baseURL: 'http://192.168.100.72:5000/api',
// });

// API.interceptors.request.use(async (config) => {
//   const token = await AsyncStorage.getItem('token');
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default API;





import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API = axios.create({
   baseURL: 'http://192.168.100.72:5000/api',
  //baseURL: 'http://10.2.145.56:5000/api',
});

API.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
