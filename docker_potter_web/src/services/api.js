import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:3001";

export const postFavorite = (book) => axios.post(`${BACKEND_URL}/favorites`, book);
export const getFavorites = () => axios.get(`${BACKEND_URL}/favorites`);
export const getFavoriteById = (id) => axios.get(`${BACKEND_URL}/favorites/${id}`);
