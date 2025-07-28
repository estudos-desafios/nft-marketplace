import { Filter, Grid, List, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAccount } from 'wagmi'

import NFTCard from '../components/NFTCard'

interface NFT {
  id: number
  tokenId: number
  name: string
  description: string
  imageUrl: string
  owner: string
  creator: string
  price: string
  isListed: boolean
}

const Marketplace = () => {
  const { isConnected } = useAccount()
  const [nfts, setNfts] = useState<NFT[]>([])
  const [filteredNFTs, setFilteredNFTs] = useState<NFT[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [priceFilter, setPriceFilter] = useState<'all' | 'listed'>('all')

  // Mock data - in real app, fetch from API
  useEffect(() => {
    const mockNFTs: NFT[] = [
      {
        id: 1,
        tokenId: 1,
        name: "Cosmic Explorer #1",
        description: "A rare cosmic explorer NFT with unique attributes",
        imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
        owner: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        creator: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        price: "0.01",
        isListed: true,
      },
      {
        id: 2,
        tokenId: 2,
        name: "Digital Art Masterpiece",
        description: "An exquisite piece of digital art",
        imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
        owner: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        creator: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        price: "0.02",
        isListed: true,
      },
      {
        id: 3,
        tokenId: 3,
        name: "Blockchain Warrior",
        description: "A fierce warrior from the blockchain realm",
        imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
        owner: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        creator: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        price: "0.015",
        isListed: false,
      },
      {
        id: 4,
        tokenId: 4,
        name: "Abstract Dreams",
        description: "A beautiful abstract digital artwork",
        imageUrl: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400",
        owner: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        creator: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        price: "0.03",
        isListed: true,
      },
      {
        id: 5,
        tokenId: 5,
        name: "Cyberpunk City",
        description: "A futuristic cityscape in cyberpunk style",
        imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
        owner: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        creator: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        price: "0.025",
        isListed: true,
      },
      {
        id: 6,
        tokenId: 6,
        name: "Nature's Harmony",
        description: "A peaceful nature scene with vibrant colors",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        owner: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        creator: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
        price: "0.018",
        isListed: false,
      },
    ]

    setNfts(mockNFTs)
    setFilteredNFTs(mockNFTs)
    setLoading(false)
  }, [])

  // Filter NFTs based on search and price filter
  useEffect(() => {
    let filtered = nfts

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(nft =>
        nft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        nft.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply price filter
    if (priceFilter === 'listed') {
      filtered = filtered.filter(nft => nft.isListed)
    }

    setFilteredNFTs(filtered)
  }, [nfts, searchTerm, priceFilter])

  const handleBuy = (nft: NFT) => {
    // In real app, this would trigger a transaction
    console.log('Buying NFT:', nft)
    alert(`Buying ${nft.name} for ${nft.price} ETH`)
  }

  const handleList = (nft: NFT) => {
    // In real app, this would open a listing modal
    console.log('Listing NFT:', nft)
    alert(`Listing ${nft.name} for sale`)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-secondary-900 mb-4">
          NFT Marketplace
        </h1>
        <p className="text-secondary-600 max-w-2xl mx-auto">
          Discover, collect, and trade unique digital assets from talented creators around the world
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search NFTs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-secondary-400" />
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as 'all' | 'listed')}
                className="input"
              >
                <option value="all">All NFTs</option>
                <option value="listed">Listed Only</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-secondary-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${viewMode === 'grid'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-secondary-600 hover:text-secondary-900'
                  }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${viewMode === 'list'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-secondary-600 hover:text-secondary-900'
                  }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-secondary-600">
          Showing {filteredNFTs.length} of {nfts.length} NFTs
        </p>
        {!isConnected && (
          <p className="text-sm text-secondary-500">
            Connect your wallet to buy and sell NFTs
          </p>
        )}
      </div>

      {/* NFT Grid/List */}
      {filteredNFTs.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-12 h-12 text-secondary-400" />
          </div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            No NFTs Found
          </h3>
          <p className="text-secondary-600">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <div className={
          viewMode === 'grid'
            ? 'grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
        }>
          {filteredNFTs.map((nft) => (
            <NFTCard
              key={nft.id}
              nft={nft}
              onBuy={handleBuy}
              onList={handleList}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Marketplace