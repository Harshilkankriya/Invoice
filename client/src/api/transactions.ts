import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001/api/transactions',
});

// Using a type strictly for the API response.
export interface TransactionResponse {
    _id: string;
    userId: string;
    type: 'income' | 'expense';
    title: string;
    subtitle?: string;
    amount: number;
    status: 'Completed' | 'Pending' | 'Processing';
    date: string;
    icon?: string;
}

export const getTransactions = async (filter?: string, search?: string): Promise<TransactionResponse[]> => {
    const params = new URLSearchParams();
    if (filter && filter !== 'All') params.append('type', filter);
    if (search) params.append('search', search);

    const { data } = await api.get(`/?${params.toString()}`);
    return data;
};
