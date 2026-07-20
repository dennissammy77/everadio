import axios from 'axios';

const apiClient = axios.create({
    // baseURL: 'http://de1.api.radio-browser.info/json/stations/bycountrycodeexact/KE',
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});

apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const errorMessage = error.response?.data?.error || 'Something went wrong';
        return Promise.reject(new Error(errorMessage));
    }
);

export default apiClient;