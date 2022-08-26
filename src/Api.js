import axios from 'axios';

// const API_URL = 'http://localhost:8000';

export default axios.create({
  baseURL: 'http://192.168.1.104:3004/'
});
