import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

// Configuração do axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token de autenticação (se necessário)
api.interceptors.request.use(
  (config) => {
    // Adicionar headers de autenticação se necessário
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Tipos
export interface NFT {
  id: number;
  tokenId: number;
  name: string;
  description: string;
  imageUrl: string;
  tokenUri: string;
  owner: string;
  creator: string;
  price: string;
  isListed: boolean;
  listingId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  external_url?: string;
  attributes?: Array<{
    trait_type: string;
    value: string | number;
  }>;
}

export interface Transaction {
  id: number;
  txHash: string;
  type: string;
  tokenId: number;
  from: string;
  to: string;
  price: string;
  blockNum: number;
  timestamp: number;
}

export interface NFTListResponse {
  nfts: NFT[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TransactionListResponse {
  transactions: Transaction[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// API Service
export const apiService = {
  // NFTs
  async getNFTs(page = 1, limit = 10): Promise<NFTListResponse> {
    const response = await api.get('/nfts', {
      params: { page, limit },
    });
    return response.data;
  },

  async getNFT(id: number): Promise<NFT> {
    const response = await api.get(`/nfts/${id}`);
    return response.data;
  },

  async getNFTMetadata(id: number): Promise<NFTMetadata> {
    const response = await api.get(`/nfts/${id}/metadata`);
    return response.data;
  },

  async createNFT(nftData: {
    name: string;
    description: string;
    imageUrl: string;
    tokenUri: string;
    owner: string;
    creator: string;
  }): Promise<NFT> {
    const response = await api.post('/nfts', nftData);
    return response.data;
  },

  async updateNFT(id: number, nftData: Partial<NFT>): Promise<NFT> {
    const response = await api.put(`/nfts/${id}`, nftData);
    return response.data;
  },

  async deleteNFT(id: number): Promise<void> {
    await api.delete(`/nfts/${id}`);
  },

  // Marketplace
  async getListedNFTs(): Promise<NFT[]> {
    const response = await api.get('/nfts/marketplace/listings');
    return response.data;
  },

  async listNFT(id: number, price: string): Promise<{ message: string; nftId: number; price: string }> {
    const response = await api.post(`/nfts/${id}/list`, { price });
    return response.data;
  },

  async buyNFT(id: number, buyer: string, price: string): Promise<{ message: string; nftId: number; txHash: string }> {
    const response = await api.post(`/nfts/${id}/buy`, { buyer, price });
    return response.data;
  },

  async cancelListing(id: number): Promise<{ message: string; nftId: number }> {
    const response = await api.delete(`/nfts/${id}/cancel-listing`);
    return response.data;
  },

  // Transactions
  async getTransactions(page = 1, limit = 10): Promise<TransactionListResponse> {
    const response = await api.get('/transactions', {
      params: { page, limit },
    });
    return response.data;
  },

  async getTransaction(id: number): Promise<Transaction> {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },

  async getTransactionsByUser(address: string): Promise<Transaction[]> {
    const response = await api.get(`/transactions/user/${address}`);
    return response.data;
  },

  async getTransactionsByNFT(tokenId: number): Promise<Transaction[]> {
    const response = await api.get(`/transactions/nft/${tokenId}`);
    return response.data;
  },

  // Health check
  async healthCheck(): Promise<{ status: string; message: string; version: string }> {
    const response = await api.get('/health');
    return response.data;
  },
};

// Hooks para React Query (opcional)
export const useNFTs = (page = 1, limit = 10) => {
  return {
    queryKey: ['nfts', page, limit],
    queryFn: () => apiService.getNFTs(page, limit),
  };
};

export const useNFT = (id: number) => {
  return {
    queryKey: ['nft', id],
    queryFn: () => apiService.getNFT(id),
    enabled: !!id,
  };
};

export const useNFTMetadata = (id: number) => {
  return {
    queryKey: ['nft-metadata', id],
    queryFn: () => apiService.getNFTMetadata(id),
    enabled: !!id,
  };
};

export const useListedNFTs = () => {
  return {
    queryKey: ['listed-nfts'],
    queryFn: () => apiService.getListedNFTs(),
  };
};

export const useTransactions = (page = 1, limit = 10) => {
  return {
    queryKey: ['transactions', page, limit],
    queryFn: () => apiService.getTransactions(page, limit),
  };
};

export default apiService;