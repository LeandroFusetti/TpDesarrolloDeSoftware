import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const alojamientosApi = axios.create({
  baseURL: API_BASE_URL
})

export const getAlojamientosFromApi = async (filtros, page, limit = 4) => {
  try {
    console.log("getAlojamientosFromApi", filtros, page, limit);
    
    const response = await alojamientosApi.get('/alojamientos', {
      params: {
        ...filtros,
        page: page,
        limit: limit
      }
    });
    
    return response.data;
  } catch (error) {
    console.error("Error fetching alojamientos:", error);
    throw error;
  }
}

export const getAlojamientoById = async (id)=>{
  try {
    const response = await alojamientosApi.get(`/alojamientos/${id}`)
    //console.log(response.data);
    return response.data
  }catch(error){
    console.error("No se encontro el alojamiento",error);
    throw error
  }
}

export const getFiltrosDisponibles = async () => {
  try {
    const response = await alojamientosApi.get('/alojamientos-filtros');
    return response.data;
  } catch (error) {
    console.error("Error obteniendo filtros disponibles:", error);
    throw error;
  }
};
