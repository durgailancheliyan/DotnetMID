import axios from 'axios';
import { LocationRequest } from '../interfaces/index';

// Replace this with your logic to get the JWT token (e.g., from localStorage)
const userString = localStorage.getItem('user');
const user = userString ? JSON.parse(userString) : null;
const getToken = () => localStorage.getItem('token');

const axiosInstance = axios.create({
  baseURL: '/api/location', // Change to your API base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export const locationService = {
  async getLocation(id: string) {
    const res = await axiosInstance.get(`${id}`);
    return res.data;
  },

  async updateLocation(practiceId: string, data: LocationRequest) {
    const res = await axiosInstance.put(`${practiceId}`, data);
    return res.data;
  },

  async createLocation(data: LocationRequest) {
    const res = await axiosInstance.post("", data);
    return res.data;
  },

  async getAllLocations() {
    const res = await axiosInstance.get("");
    return res.data;
  },

  async deleteLocation(id: string) {
    const res = await axiosInstance.delete(`${id}`);
    return res.data;
  },

  async getLocationsByUserId(userId: string) {
    const res = await axiosInstance.get(`by-user/${userId}`);
    return res.data;
  },
};
