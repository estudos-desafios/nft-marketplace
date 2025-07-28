import { ArrowLeft, Calendar, ExternalLink, ShoppingCart, Tag, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAccount } from 'wagmi'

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
  tokenUri: string
}

interface NFTMetadata {
  name: string
  description: string
  image: string
  external_url?: string
  attributes?: Array<{
    trait_type: string
    value: string | number
  }>
}

const NFTDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { address, isConnected } = useAccount()
  const [nft, setNft] = useState<NFT | null>(null)
  const [metadata, setMetadata] = useState<NFTMetadata | null>(null)
  const [loading, setLoading] = useState(true)
  const [buying, setBuying] = useState(false)

  useEffect(() => {
    if (!id) return

    // Mock data - in real app, fetch from API
    const mockNFT: NFT = {
      id: parseInt(id),
      tokenId: parseInt(id),
      name: `Cosmic Explorer #${id}`,
      description: "A rare cosmic explorer NFT with unique attributes. This digital artwork represents the fusion of technology and creativity, featuring vibrant colors and intricate details that make it truly one-of-a-kind.",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
      owner: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
      creator: "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
      price: "0.01",
      isListed: true,
      tokenUri: `ipfs://QmExample${id}`,
    }

    const mockMetadata: NFTMetadata = {
      name: mockNFT.name,
      description: mockNFT.description,
      image: mockNFT.imageUrl,
      external_url: "https://nft-marketplace.com",
      attributes: [
        { trait_type: "Rarity", value: "Legendary" },
        { trait_type: "Background", value: "Cosmic" },
        { trait_type: "Eyes", value: "Galaxy" },
        { trait_type: "Mouth", value: "Smile" },
        { trait_type: "Accessory", value: "Crown" },
        { trait_type: "Generation", value: 1 },
      ]
    }

    setNft(mockNFT)
    setMetadata(mockMetadata)
    setLoading(false)
  }, [id])

  const isOwner = address?.toLowerCase() === nft?.owner.toLowerCase()

  const formatPrice = (price: string) => {
    const numPrice = parseFloat(price)
    if (numPrice >= 1) {
      return `${numPrice} ETH`
    } else {
      return `${(numPrice * 1000).toFixed(0)} Gwei`
    }
  }

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const handleBuy = async () => {
    if (!nft || !isConnected) return

    setBuying(true)
    try {
      // In real app, this would trigger a transaction
      console.log('Buying NFT:', nft)
      alert(`Buying ${nft.name} for ${nft.price} ETH`)

      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Navigate back to marketplace
      navigate('/marketplace')
    } catch (error) {
      console.error('Error buying NFT:', error)
      alert('Error buying NFT. Please try again.')
    } finally {
      setBuying(false)
    }
  }

  const handleList = () => {
    if (!nft) return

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

  if (!nft) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-secondary-800 mb-4">
          NFT Not Found
        </h2>
        <p className="text-secondary-600 mb-8">
          The NFT you're looking for doesn't exist.
        </p>
        <button
          onClick={() => navigate('/marketplace')}
          className="btn btn-primary"
        >
          Back to Marketplace
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-secondary-600 hover:text-secondary-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image Section */}
        <div className="space-y-6">
          <div className="aspect-square rounded-2xl overflow-hidden bg-secondary-100">
            <img
              src={nft.imageUrl}
              alt={nft.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* External Link */}
          {metadata?.external_url && (
            <a
              href={metadata.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline w-full flex items-center justify-center space-x-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View on External Site</span>
            </a>
          )}
        </div>

        {/* Details Section */}
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-secondary-900 mb-4">
              {nft.name}
            </h1>
            <p className="text-secondary-600 text-lg leading-relaxed">
              {nft.description}
            </p>
          </div>

          {/* Price and Actions */}
          {nft.isListed && (
            <div className="bg-primary-50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-secondary-600">Current Price</span>
                <span className="text-3xl font-bold text-primary-600">
                  {formatPrice(nft.price)}
                </span>
              </div>

              {isConnected && !isOwner ? (
                <button
                  onClick={handleBuy}
                  disabled={buying}
                  className="btn btn-primary btn-lg w-full flex items-center justify-center space-x-2"
                >
                  {buying ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      <span>Buy Now</span>
                    </>
                  )}
                </button>
              ) : !isConnected ? (
                <div className="text-center">
                  <p className="text-secondary-600 mb-4">
                    Connect your wallet to buy this NFT
                  </p>
                </div>
              ) : null}
            </div>
          )}

          {/* NFT Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-secondary-900">
              NFT Information
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Tag className="w-5 h-5 text-secondary-400" />
                <div>
                  <p className="text-sm text-secondary-500">Token ID</p>
                  <p className="font-medium text-secondary-900">#{nft.tokenId}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-secondary-400" />
                <div>
                  <p className="text-sm text-secondary-500">Owner</p>
                  <p className="font-medium text-secondary-900">
                    {truncateAddress(nft.owner)}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-secondary-400" />
                <div>
                  <p className="text-sm text-secondary-500">Creator</p>
                  <p className="font-medium text-secondary-900">
                    {truncateAddress(nft.creator)}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-secondary-400" />
                <div>
                  <p className="text-sm text-secondary-500">Created</p>
                  <p className="font-medium text-secondary-900">2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* Attributes */}
          {metadata?.attributes && metadata.attributes.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-secondary-900">
                Attributes
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {metadata.attributes.map((attr, index) => (
                  <div
                    key={index}
                    className="bg-secondary-50 rounded-lg p-3 text-center"
                  >
                    <p className="text-xs text-secondary-500 mb-1">
                      {attr.trait_type}
                    </p>
                    <p className="font-medium text-secondary-900">
                      {attr.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Owner Actions */}
          {isConnected && isOwner && !nft.isListed && (
            <div className="bg-secondary-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                Owner Actions
              </h3>
              <button
                onClick={handleList}
                className="btn btn-primary w-full"
              >
                List for Sale
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NFTDetail