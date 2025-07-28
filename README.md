# 🎨 NFT Marketplace Full Stack - Complete Guide

A complete **decentralized NFT marketplace** built with modern architecture, Web3 integration, and software engineering best practices. The application allows users to connect their wallets, view NFTs from a collection, and perform secure buy and sell operations on the Ethereum testnet.

## 🎯 Project Objectives

Demonstrate in practice the construction of a complete decentralized application (dApp) with:

- **Web3 Development** and blockchain integration
- **Wallet Integration** (WalletConnect, Wagmi, RainbowKit)
- **RESTful APIs with Go** for high performance
- **Tokenization and transfer** of digital assets (NFTs)
- **Modular and scalable** architecture

---

## 🚀 Implemented Features

### ✅ Core Features
- 🔗 **Connect wallet** via Metamask or WalletConnect
- 📋 **List NFTs** available in the marketplace
- 🔍 **Display details** and metadata of each NFT
- 💰 **Buy NFTs** with blockchain transactions
- 📝 **List NFTs for sale** (listing via contract)
- 📊 **Simplified transaction history**
- 🗄️ **Go API** to serve NFT metadata (ERC721 standard)

### 🚀 Future Features
- 🎯 **NFT Staking**
- 🎨 **Dynamic minting** via frontend
- 🌐 **IPFS integration** for images
- ⭐ **Reputation system** for sellers
- 📈 **Analytics dashboard** on-chain

---

## 🏗️ System Architecture

```
Frontend (React + Wagmi) <--> Backend (Go REST API) <--> Blockchain (Ethereum testnet)
```

### 🔄 Data Flow
1. **Frontend**: React with RainbowKit, Wagmi and Viem for wallet connection, listing and NFT purchases
2. **Backend**: Go with Fiber serving RESTful endpoints for NFT metadata and transaction recording
3. **Smart Contract**: Solidity (ERC721) for NFT issuance, listing and sale, compiled and deployed via Hardhat
4. **Blockchain**: Goerli or Sepolia Testnet, accessed via Alchemy or Infura RPC
5. **Storage**: JSONs served via local API (can be extended to IPFS)

---

## 📦 Technology Stack

| Layer | Stack / Tools | Version |
|-------|---------------|---------|
| **Frontend** | React, Vite, Wagmi, RainbowKit, Tailwind CSS | React 18+ |
| **Backend** | Go, Fiber, REST API | Go 1.20+ |
| **Smart Contracts** | Solidity, Hardhat, OpenZeppelin | Solidity ^0.8.0 |
| **Blockchain** | Ethereum (Goerli / Sepolia) | - |
| **Infrastructure** | Railway / Render (API), Vercel (Web) | - |
| **Wallet Support** | Metamask, WalletConnect | - |

---

## 📁 Project Structure

```
nft-marketplace/
├── backend/                 # Go API
│   ├── main.go             # Application entry point
│   ├── routes/             # Route definitions
│   │   ├── nft.go         # NFT routes
│   │   └── transaction.go # Transaction routes
│   ├── handlers/           # Business logic
│   │   └── nft_handler.go
│   ├── models/             # Data models
│   │   ├── nft.go
│   │   └── transaction.go
│   ├── middleware/         # Middlewares (CORS, etc.)
│   ├── config/             # Configurations
│   ├── go.mod              # Go dependencies
│   ├── Dockerfile          # Containerization
│   └── railway.json        # Railway deployment
├── frontend/               # React App
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Header.tsx
│   │   │   └── NFTCard.tsx
│   │   ├── pages/          # Application pages
│   │   │   ├── Home.tsx
│   │   │   ├── Marketplace.tsx
│   │   │   ├── NFTDetail.tsx
│   │   │   └── MyNFTs.tsx
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Utilities
│   │   ├── App.tsx         # Main component
│   │   └── main.tsx        # Entry point
│   ├── package.json        # Node.js dependencies
│   ├── vite.config.ts      # Vite configuration
│   ├── tailwind.config.js  # Tailwind configuration
│   └── tsconfig.json       # TypeScript configuration
├── contracts/              # Smart Contracts
│   ├── NFTToken.sol        # ERC721 contract
│   ├── NFTMarketplace.sol  # Main contract
│   ├── hardhat.config.js   # Hardhat configuration
│   ├── scripts/            # Deployment scripts
│   │   └── deploy.js
│   ├── test/               # Contract tests
│   └── package.json        # Hardhat dependencies
├── docs/                   # Documentation
│   ├── API.md             # API documentation
│   └── DEPLOYMENT.md      # Deployment guide
├── docker-compose.yml      # Container orchestration
├── Makefile               # Automation commands
├── setup.sh               # Setup script
└── README.md              # This file
```

---

## 🛠️ Prerequisites

### 📋 System Requirements
- **Node.js** 18+ and Yarn/NPM installed
- **Go** 1.20+ with modules enabled
- **Git** for version control
- **Metamask** with testnet (Goerli/Sepolia) configured

### 🔑 Required Accounts
- **Alchemy** or **Infura** (RPC endpoint)
- **Vercel** (frontend deployment)
- **Railway** or **Render** (backend deployment)
- **GitHub** (repository and CI/CD)

### 💰 Test Resources
- **Testnet faucet** (free ETH for testing)
- **Hardhat** for contract deployment
- **Etherscan** for contract verification

---

## 🚀 Quick Setup

### 1. Clone and Initial Setup
```bash
git clone <repository-url>
cd nft-marketplace

# Automatic setup (Linux/Mac)
./setup.sh

# Or manual setup
make setup
```

### 2. Configure Environment Variables

#### Backend (.env)
```bash
cd backend
cp env.example .env
```

```env
PORT=8080
ENVIRONMENT=development
CORS_ORIGIN=http://localhost:3000
```

#### Frontend (.env)
```bash
cd frontend
cp env.example .env
```

```env
VITE_API_URL=http://localhost:8080
VITE_CONTRACT_ADDRESS=your_deployed_contract_address
VITE_CHAIN_ID=11155111  # Sepolia
```

#### Smart Contracts (.env)
```bash
cd contracts
cp env.example .env
```

```env
PRIVATE_KEY=your_private_key
ALCHEMY_API_KEY=your_alchemy_key
ETHERSCAN_API_KEY=your_etherscan_key
```

### 3. Deploy Smart Contracts

```bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

### 4. Start Backend

```bash
cd backend
go mod tidy
go run main.go
```

### 5. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Access URLs

- **Frontend:** http://localhost:3000 (or 3001 if 3000 is occupied)
- **Backend API:** http://localhost:8080
- **API Health Check:** http://localhost:8080/health

---

## 📚 API Endpoints

### NFTs
- `GET /api/v1/nfts` - List all NFTs
- `GET /api/v1/nfts/:id` - Get specific NFT
- `GET /api/v1/nfts/:id/metadata` - Get ERC721 metadata
- `POST /api/v1/nfts` - Create new NFT
- `PUT /api/v1/nfts/:id` - Update NFT
- `DELETE /api/v1/nfts/:id` - Delete NFT

### Marketplace
- `GET /api/v1/nfts/marketplace/listings` - Listed NFTs
- `POST /api/v1/nfts/:id/list` - List NFT
- `POST /api/v1/nfts/:id/buy` - Buy NFT
- `DELETE /api/v1/nfts/:id/cancel-listing` - Cancel listing

### Transactions
- `GET /api/v1/transactions` - List transactions
- `GET /api/v1/transactions/:id` - Get specific transaction
- `GET /api/v1/transactions/user/:address` - User transactions
- `GET /api/v1/transactions/nft/:tokenId` - NFT transactions

---

## 🔧 Useful Commands

### Development
```bash
# Start all services
make dev

# Frontend only
make frontend

# Backend only
make backend

# Tests
make test

# Build
make build
```

### Deployment
```bash
# Deploy smart contracts
make deploy-contracts

# Deploy backend
make deploy-backend

# Deploy frontend
make deploy-frontend
```

---

## 🔐 Security

### Smart Contracts
- **Reentrancy protection** in contracts
- **Input validation** and security checks
- **Pausability** for emergencies
- **Ownership controls** for administrative functions

### Backend
- **Input sanitization** in all APIs
- **Rate limiting** to prevent spam
- **CORS properly configured**
- **Wallet validation** before sensitive operations

### Frontend
- **Connected wallet validation** before interactions
- **Error boundaries** for error handling
- **Loading states** for better UX
- **HTTPS required** in production

---

## 🧪 Testing

### Smart Contracts
```bash
cd contracts
npx hardhat test
npx hardhat coverage
```

### Backend
```bash
cd backend
go test ./...
go test -v -cover ./...
```

### Frontend
```bash
cd frontend
npm test
npm run test:coverage
```

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy to Vercel via GitHub integration
```

### Backend (Railway/Render)
```bash
cd backend
# Configure environment variables
# Deploy via Railway or Render dashboard
```

### Smart Contracts
```bash
cd contracts
npx hardhat run scripts/deploy.js --network mainnet
npx hardhat verify --network mainnet CONTRACT_ADDRESS
```

---

## 🏆 Technical Differentiators

### Strengths
- **Modular project** with clear separation between layers
- **Go backend code** ideal for high performance
- **Ethereum standards usage** (ERC721) and compatible metadata
- **Real integration** with testnet via popular wallets
- **Extensible architecture** for production

### Performance
- **Redis cache** for NFT metadata
- **Lazy loading** of images in frontend
- **Query optimization** in backend
- **CDN** for static assets

---

## 🤝 Contributing

1. **Fork** the project
2. **Create a branch** for your feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Code Standards
- **Go**: Use `gofmt` and `golint`
- **React**: Use ESLint and Prettier
- **Solidity**: Use Solhint
- **Commits**: Use conventional commits

---

## 📄 License

This project is under the MIT license. See the [LICENSE](LICENSE) file for more details.

---

## 🆘 Support

If you encounter any problems or have questions:

1. **Check the documentation** in [docs/](docs/)
2. **Open an issue** on GitHub
3. **Consult the guide** [QUICK-START.md](QUICK-START.md)
4. **Use the Makefile** for common commands

---

## 🙏 Acknowledgments

- [OpenZeppelin](https://openzeppelin.com/) for secure contracts
- [Wagmi](https://wagmi.sh/) for Web3 integration
- [RainbowKit](https://www.rainbowkit.com/) for wallet UI
- [Fiber](https://gofiber.io/) for Go framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vite](https://vitejs.dev/) for modern build tool

---

## 📈 Roadmap

### Phase 1 - MVP ✅
- [x] Basic smart contracts
- [x] Simple Go API
- [x] Basic React frontend
- [x] Web3 integration

### Phase 2 - Improvements 🚧
- [ ] Royalty system
- [ ] IPFS integration
- [ ] Analytics dashboard
- [ ] E2E tests

### Phase 3 - Scalability 🎯
- [ ] Layer 2 support
- [ ] Multi-chain
- [ ] Mobile app
- [ ] DAO governance

---

**🎯 Ready to start?** Follow the setup instructions above and start exploring the world of NFTs! For specific implementation questions, consult the [development guide](ai-nft-marketplace.md).