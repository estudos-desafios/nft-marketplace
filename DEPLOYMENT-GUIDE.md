# 🚀 Quick Deployment Guide for LinkedIn Showcase

## Frontend Deployment (Vercel) - 5 Minutes

### 1. Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository: `abrahao-dev/nft-marketplace`

### 2. Configure Build Settings
- **Framework Preset**: Vite
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### 3. Environment Variables
Add these in Vercel dashboard:
```
VITE_API_URL=https://your-backend-url.com
VITE_CONTRACT_ADDRESS=your_contract_address
VITE_CHAIN_ID=11155111
```

### 4. Deploy
Click "Deploy" and wait 2-3 minutes!

## Backend Deployment (Railway) - 5 Minutes

### 1. Connect to Railway
1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"

### 2. Configure
- **Repository**: `abrahao-dev/nft-marketplace`
- **Root Directory**: `backend`
- **Build Command**: `go build -o main .`
- **Start Command**: `./main`

### 3. Environment Variables
Add in Railway dashboard:
```
PORT=8080
ENVIRONMENT=production
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

## Smart Contracts (Sepolia Testnet)

### 1. Deploy Contracts
```bash
cd contracts
npm install
npx hardhat run scripts/deploy.js --network sepolia
```

### 2. Update Environment Variables
Copy the deployed contract addresses to your frontend/backend environment variables.

## 🎯 LinkedIn Post Template

```
🚀 Just deployed my NFT Marketplace project live!

✨ Live Demo: [Your Vercel URL]
📚 GitHub: https://github.com/abrahao-dev/nft-marketplace

This full-stack dApp demonstrates:
• Real Web3 integration
• Modern React + Go architecture
• Smart contract deployment
• Production-ready deployment

Built with React, Wagmi, Go, Solidity, and deployed on Vercel + Railway.

#Web3 #NFT #FullStack #DeFi #OpenSource
```

## 📸 Screenshots for LinkedIn

Take screenshots of:
1. **Homepage** - Show the main interface
2. **Wallet Connection** - Demonstrate Web3 integration
3. **NFT Marketplace** - Show the listing functionality
4. **GitHub Repository** - Show the professional documentation

## 🎉 You're Ready!

Your project is now:
- ✅ **Public on GitHub** with professional documentation
- ✅ **Deployed live** for demonstration
- ✅ **Ready for LinkedIn showcase**
- ✅ **Professional portfolio piece**

Go ahead and share your amazing work! 🚀