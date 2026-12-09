
import axios from "axios"

const API = axios.create({
    baseURL: 'https://winter-1.onrender.com' || 'http://localhost:3000',
    withCredentials: true,
})

export default API
