
import axios from "axios";

const API_URL = "http://localhost:5000/api/wilayah";

export const getNasional = () => axios.get(`${API_URL}/nasional`);
export const getAllProvinsi = () => axios.get(`${API_URL}/provinsi`);
export const getProvinsiByCode = (kode) => axios.get(`${API_URL}/provinsi/${kode}`);
export const getKabupaten = () => axios.get(`${API_URL}/kabupaten`);
export const getKabupatenByKode = (kode) => axios.get(`${API_URL}/kabupaten/${kode}`);
  