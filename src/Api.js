import axios from 'axios';

// const API_URL = 'https://shanthi-develop-api.herokuapp.com/';
// const API_URL = 'http://10.0.2.2:3004/';
// const API_URL = 'http://localhost:3004/';
// const API_URL = 'https://shanthi-backend.vercel.app/';
// const API_URL = 'https://shanthi-backend.onrender.com/';
// const API_URL = 'https://shanthidb.onrender.com/';
// const API_URL = 'https://shanthi-node.el.r.appspot.com/';
// const API_URL = 'https://shanthi-node.el.r.appspot.com/';
// const API_URL = 'https://g547bsk2f8.execute-api.ap-south-1.amazonaws.com/dev/'
const API_URL = 'https://d431-103-88-77-212.ngrok-free.app/';
export default axios.create({
  baseURL: API_URL,
});
