import { ConnectButton } from '@rainbow-me/rainbowkit'
import { ArrowRight, Shield, Sparkles, Users, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAccount } from 'wagmi'

import NFTCard from '../components/NFTCard'

const Home = () => {
  const { isConnected } = useAccount()

  // Mock featured NFTs
  const featuredNFTs = [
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
  ]

  const features = [
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "All transactions are secured by smart contracts on the Ethereum blockchain"
    },
    {
      icon: Zap,
      title: "Fast & Efficient",
      description: "Built with modern Web3 technologies for the best user experience"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Join a growing community of NFT enthusiasts and creators"
    },
    {
      icon: Sparkles,
      title: "Unique Collections",
      description: "Discover and collect unique digital assets from talented artists"
    }
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
            Discover, Collect & Trade
            <span className="block text-primary-600">Unique NFTs</span>
          </h1>
          <p className="text-xl text-secondary-600 mb-8 max-w-2xl mx-auto">
            Join the future of digital ownership. Buy, sell, and trade unique NFTs
            on our secure and user-friendly marketplace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isConnected ? (
              <Link
                to="/marketplace"
                className="btn btn-primary btn-lg flex items-center space-x-2"
              >
                <span>Explore Marketplace</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <ConnectButton />
            )}
            <Link
              to="/marketplace"
              className="btn btn-outline btn-lg"
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            Why Choose Our Marketplace?
          </h2>
          <p className="text-secondary-600 max-w-2xl mx-auto">
            Built with cutting-edge Web3 technologies for the best NFT trading experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-secondary-600">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Featured NFTs Section */}
      <section className="py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-secondary-900 mb-2">
              Featured NFTs
            </h2>
            <p className="text-secondary-600">
              Discover the latest and most popular NFTs
            </p>
          </div>
          <Link
            to="/marketplace"
            className="btn btn-outline flex items-center space-x-2"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredNFTs.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Start Your NFT Journey?
        </h2>
        <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
          Connect your wallet and start exploring thousands of unique NFTs from
          talented creators around the world.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {isConnected ? (
            <Link
              to="/marketplace"
              className="btn bg-white text-primary-600 hover:bg-primary-50 btn-lg"
            >
              Start Trading
            </Link>
          ) : (
            <ConnectButton />
          )}
        </div>
      </section>
    </div>
  )
}

export default Home