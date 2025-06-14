import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const alojamientosApi = axios.create({
  baseURL: API_BASE_URL
})

export const getAlojamientos = async (filtros, page, limit) => {
  try {
    const response = await alojamientosApi.get('/alojamientos', {
      params: {
        //...filtros,
        page: page,
        limit: limit
      }
    });
    console.log(response.data);
    //return response.data;
  } catch (error) {
    console.error("Error fetching alojamientos:", error);
    throw error;
  }
}