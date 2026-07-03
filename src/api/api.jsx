import axios from "axios";

const api = axios.create({
  baseURL: "https://fixmycity-backend-nine.vercel.app", 
});

export default api;