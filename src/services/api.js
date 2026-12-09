
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5000/api",
//   headers: {
//     "Content-Type": "application/json"
//   }
// });

// export default api;

// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://projectbackend-1-5xgn.onrender.com",
//   withCredentials: true,
//   headers: {
//     "Content-Type": "application/json"
//   }
// });

// export default api;

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ||
    "https://projectbackend-1-5xgn.onrender.com/api",

  withCredentials: true,

  headers: {
    "Content-Type": "application/json"
  }
});

export default api;


