import { UserRequest, PracticeRequest, OnboardingStatus, LocationRequest, PracticeRoleRequest, OnboardingResponse } from '@/interfaces';
import axios from 'axios';

// Update API URL to match the server's endpoint
const API_URL = '/api/Onboarding';
const userString = localStorage.getItem('user');
const user = userString ? JSON.parse(userString) : null;

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true
});

// Add request interceptor for token handling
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

// Add response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

class OnboardingService {
    async getOnboardingData(userId: string): Promise<OnboardingResponse> {
        try {
            const response = await api.get<OnboardingResponse>(`/${user.id}/data`);
            return response.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to get onboarding data');
        }
    }
    async getOnboardingStatus(): Promise<OnboardingStatus> {
        try {
            const response = await api.get<OnboardingStatus>(`/onboarding/${user.id}/status`);
            return response.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Failed to get onboarding status');
        }
    }

    // Save Practice section
    async savePracticeSection(data: PracticeRequest): Promise<any> {
         try {
            let response;
            // If logo is present and is a File, use FormData
            if (data.logo && typeof data.logo !== 'string') {
                const formData = new FormData();
                Object.entries(data).forEach(([key, value]) => {
                    if (key === 'logo' && value) {
                        formData.append('logo', value as File);
                    } else if (value !== undefined && value !== null) {
                        formData.append(key, value as string);
                    }
                });
                response = await api.post(`/practice/${user.id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                response = await api.post(`/practice/${user.id}`, data);
            }
            if (!response.data) {
                throw new Error('No data received from server');
            }
            return response.data;
        } catch (error: any) {
            if (error.response?.status === 200) {
                console.log('Practice created successfully:', error.response.data);
                return error.response.data;
            }
            throw new Error(error.response?.data?.message || 'Failed to create practice');
        }
    }

    // Save Locations section
    async saveLocationsSection(data: LocationRequest[]): Promise<any> {
        const response = await api.post(`/location/${user.id}/bulk`, data); // Assumes LocationController with POST /api/location/bulk
        return response.data;
    }

    // Save Locations section
    async savePracticeRolesSection(data: PracticeRoleRequest[]): Promise<any> {
        const response = await api.post(`/practicerole/bulk`, data); // Assumes LocationController with POST /api/location/bulk
        return response.data;
    }

    // Save Users section
    async saveUsersSection(data: UserRequest[]): Promise<any> {
        const response = await api.post(`/user/${user.id}/bulk`, data); // Assumes UserController with POST /api/user/bulk
        return response.data;
    }

    // Save Subscription section
    async saveSubscriptionSection(data: { SubscriptionPlan: string; AdminPrimaryLocationId?: string }): Promise<any> {
        const response = await api.post('/subscription', data); // Assumes SubscriptionController with POST /api/subscription
        return response.data;
    }
}

export const onboardingService = new OnboardingService();