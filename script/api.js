import axios from "https://cdn.jsdelivr.net/npm/axios@1.7.9/+esm";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});
export async function data_retreaving() {
    try {
        const data = await api.get("/plants")
    return data.data
        
    } catch (error) {
        console.error(error)
    }
}
