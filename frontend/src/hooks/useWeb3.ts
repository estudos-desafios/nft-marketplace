import { useState } from 'react';
import { formatEther, parseEther } from 'viem';
import { useAccount, useContractRead, useContractWrite, useWaitForTransaction } from 'wagmi';

// ABI simplificado para exemplo
const NFT_MARKETPLACE_ABI = [
  {
    inputs: [
      { name: 'tokenId', type: 'uint256' },
      { name: 'price', type: 'uint256' }
    ],
    name: 'listNFT',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function'
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'buyNFT',
    outputs: [],
    stateMutability: 'payable',
    type: 'function'
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'getListing',
    outputs: [
      { name: 'seller', type: 'address' },
      { name: 'price', type: 'uint256' },
      { name: 'isActive', type: 'bool' },
      { name: 'listingId', type: 'uint256' }
    ],
    stateMutability: 'view',
    type: 'function'
  }
];

export const useWeb3 = () => {
  const { address, isConnected } = useAccount();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Contract addresses (deve vir das variáveis de ambiente)
  const MARKETPLACE_ADDRESS = import.meta.env.VITE_MARKETPLACE_ADDRESS as `0x${string}`;

  // Hook para listar NFT
  const useListNFT = () => {

    const { data: writeData, write: listNFT, isLoading: isListing } = useContractWrite({
      address: MARKETPLACE_ADDRESS,
      abi: NFT_MARKETPLACE_ABI,
      functionName: 'listNFT',
    });

    const { isLoading: isWaiting, isSuccess } = useWaitForTransaction({
      hash: writeData?.hash,
    });

    const handleListNFT = async (nftTokenId: number, nftPrice: string) => {
      if (!isConnected) {
        setError('Carteira não conectada');
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const priceInWei = parseEther(nftPrice);

        await listNFT({
          args: [BigInt(nftTokenId), priceInWei],
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao listar NFT');
      } finally {
        setIsLoading(false);
      }
    };

    return {
      listNFT: handleListNFT,
      isLoading: isListing || isWaiting,
      isSuccess,
      error,
      transactionHash: writeData?.hash,
    };
  };

  // Hook para comprar NFT
  const useBuyNFT = () => {
    const { data: writeData, write: buyNFT, isLoading: isBuying } = useContractWrite({
      address: MARKETPLACE_ADDRESS,
      abi: NFT_MARKETPLACE_ABI,
      functionName: 'buyNFT',
    });

    const { isLoading: isWaiting, isSuccess } = useWaitForTransaction({
      hash: writeData?.hash,
    });

    const handleBuyNFT = async (tokenId: number, price: string) => {
      if (!isConnected) {
        setError('Carteira não conectada');
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const priceInWei = parseEther(price);

        await buyNFT({
          args: [BigInt(tokenId)],
          value: priceInWei,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao comprar NFT');
      } finally {
        setIsLoading(false);
      }
    };

    return {
      buyNFT: handleBuyNFT,
      isLoading: isBuying || isWaiting,
      isSuccess,
      error,
      transactionHash: writeData?.hash,
    };
  };

  // Hook para obter informações de listagem
  const useGetListing = (tokenId: number) => {
    const { data, isLoading, error: contractError } = useContractRead({
      address: MARKETPLACE_ADDRESS,
      abi: NFT_MARKETPLACE_ABI,
      functionName: 'getListing',
      args: [BigInt(tokenId)],
      enabled: !!tokenId,
    });

    const listing = data ? {
      seller: (data as any)[0] as `0x${string}`,
      price: formatEther((data as any)[1] as bigint),
      isActive: (data as any)[2] as boolean,
      listingId: Number((data as any)[3] as bigint),
    } : null;

    return {
      listing,
      isLoading,
      error: contractError?.message || null,
    };
  };

  // Hook para verificar se NFT está listado
  const useIsListed = (tokenId: number) => {
    const { listing } = useGetListing(tokenId);
    return {
      isListed: listing?.isActive || false,
      price: listing?.price || '0',
      seller: listing?.seller || null,
    };
  };

  // Hook para obter saldo ETH
  const useBalance = () => {
    return {
      balance: '0', // Placeholder - would need useBalance hook from wagmi
      formattedBalance: '0 ETH', // Placeholder
    };
  };

  return {
    address,
    isConnected,
    isLoading,
    error,
    setError,
    useListNFT,
    useBuyNFT,
    useGetListing,
    useIsListed,
    useBalance,
  };
};