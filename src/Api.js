import axios from 'axios';

// const API_URL = 'https://shanthi-develop-api.herokuapp.com/';
// const API_URL = 'http://10.0.2.2:3004/';
// const API_URL = 'https://shanthi-backend.vercel.app/';
// const API_URL = 'https://shanthi-backend.onrender.com/';
const API_URL = 'https://shanthidb.onrender.com/';
export default axios.create({
  baseURL: API_URL,
});
