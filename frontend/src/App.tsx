import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Route, Routes } from 'react-router-dom'
import { useAccount } from 'wagmi'

import Header from './components/Header'
import Home from './pages/Home'
import Marketplace from './pages/Marketplace'
import MyNFTs from './pages/MyNFTs'
import NFTDetail from './pages/NFTDetail'

function App() {
  const { isConnected } = useAccount()

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-secondary-100">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/nft/:id" element={<NFTDetail />} />
          <Route
            path="/my-nfts"
            element={
              isConnected ? <MyNFTs /> : (
                <div className="text-center py-20">
                  <h2 className="text-2xl font-bold text-secondary-800 mb-4">
                    Connect Your Wallet
                  </h2>
                  <p className="text-secondary-600 mb-8">
                    Please connect your wallet to view your NFTs
                  </p>
                  <ConnectButton />
                </div>
              )
            }
          />
        </Routes>
      </main>

      <footer className="bg-secondary-800 text-white py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p>
            &copy; 2025 NFT Marketplace. Built with ❤️ by{' '}
            <a
              href="https://www.matheusabrahao.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 transition-colors duration-200 underline"
            >
              Abrahao Dev
            </a>{' '}
            using Web3 technologies.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App