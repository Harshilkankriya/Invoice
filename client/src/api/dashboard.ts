import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001/api/dashboard',
});

export const getDashboardMetrics = async () => {
    const { data } = await api.get('/metrics');
    return data;
};

export const getDashboardChart = async () => {
    const { data } = await api.get('/chart');
    return data;
};
