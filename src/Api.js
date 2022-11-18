import axios from 'axios';

// const API_URL = 'https://shanthi-develop-api.herokuapp.com/';
// const API_URL = 'http://10.0.2.2:3004/';
const API_URL = 'https://shanthi-jewellers.herokuapp.com/';

export default axios.create({
  baseURL: API_URL,
});
