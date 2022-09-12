import axios from 'axios';

const API_URL = 'https://shanthi-develop-api.herokuapp.com/';

export default axios.create({
  baseURL: API_URL,
});
