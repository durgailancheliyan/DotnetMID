import { LocationResponse, PracticeRoleResponse, UserRequest, UserResponse } from "@/interfaces";
import axios from "axios";

const API_URL = '/api/user';
const userString = localStorage.getItem('user');
const user = userString ? JSON.parse(userString) : null;

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const UsersService  = {
    async getPracticeRoles(): Promise<PracticeRoleResponse[]> {
        try {
            const response = await api.get<PracticeRoleResponse[]>(`${user.id}/roles`);
            return response.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to get practice roles');
        }
    },
    async getPracticeLocations(): Promise<LocationResponse[]> {
        try {
            const response = await api.get<LocationResponse[]>(`${user.id}/locations`);
            return response.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to get practice locations');
        }
    },
    async getUsers(): Promise<UserResponse[]> {
        try {
            const response = await api.get<UserResponse[]>(`/${user.id}`);
            return response.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to get users');
        }
    },

    async createUser(userData: UserRequest): Promise<UserResponse> {
        try {
            const response = await api.post<UserResponse>(`/users`, userData);
            return response.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to create user');
        }
    },

    async updateUser(userId: string, userData: UserRequest): Promise<UserResponse> {
        try {
            const response = await api.put<UserResponse>(`/update/${userId}`, userData);
            return response.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to update user');
        }
    },

    async deleteUser(userId: string): Promise<void> {
        try {
            await api.delete(`/users/${userId}`);
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to delete user');
        }
    }
}