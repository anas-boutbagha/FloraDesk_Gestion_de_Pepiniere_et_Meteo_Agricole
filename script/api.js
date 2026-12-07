// axios inport
import axios from "https://cdn.jsdelivr.net/npm/axios@1.7.9/+esm";
import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm"

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

export async function dataRetreaving() {
    try {
        const data = await api.get("/plants")
    return data.data
        
    } catch (error) {
        console.error(error)
    }
}

export async function dataPlantAjout(formData) {
  try {
    const data = await api.post("/plants", formData);
    return data.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
export async function dataPlantDel(id) {
  try {
    const data = await api.delete(`/plants/${id}`);
    return data.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
export async function dataPlantmodif(formData , id) {
  try {
    const data = await api.put(`/plants/${id}` , formData);
    return data.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

