# 🎨 NFT Marketplace Full Stack - Guia Completo

Um **marketplace de NFTs descentralizado** completo construído com arquitetura moderna, integração Web3 e boas práticas de engenharia de software. A aplicação permite que usuários conectem suas carteiras, visualizem NFTs de uma coleção, e realizem operações de compra e venda de forma segura sobre a Ethereum testnet.

## 🎯 Objetivos do Projeto

Demonstrar na prática a construção de uma aplicação descentralizada (dApp) completa, com:

- **Desenvolvimento Web3** e integração com blockchain
- **Integração com carteiras** (WalletConnect, Wagmi, RainbowKit)
- **APIs RESTful com Go** para alta performance
- **Tokenização e transferência** de ativos digitais (NFTs)
- **Arquitetura modular** e escalável

---

## 🚀 Funcionalidades Implementadas

### ✅ Core Features
- 🔗 **Conectar carteira** via Metamask ou WalletConnect
- 📋 **Listar NFTs** disponíveis no marketplace
- 🔍 **Exibir detalhes** e metadata de cada NFT
- 💰 **Comprar NFTs** com transações na blockchain
- 📝 **Colocar NFTs à venda** (listagem via contrato)
- 📊 **Histórico de transações** simplificado
- 🗄️ **API Go** para servir metadata dos NFTs (padrão ERC721)

### 🚀 Funcionalidades Futuras
- 🎯 **Staking de NFTs**
- 🎨 **Mintagem dinâmica** via frontend
- 🌐 **Integração com IPFS** para imagens
- ⭐ **Sistema de reputação** para vendedores
- 📈 **Dashboard com analytics** on-chain

---

## 🏗️ Arquitetura do Sistema

```
Frontend (React + Wagmi) <--> Backend (Go REST API) <--> Blockchain (Ethereum testnet)
```

### 🔄 Fluxo de Dados
1. **Frontend**: React com RainbowKit, Wagmi e Viem para conexão com carteira, listagem e compra de NFTs
2. **Backend**: Go com Fiber servindo endpoints RESTful para metadados dos NFTs e registro de transações
3. **Smart Contract**: Solidity (ERC721) para emissão, listagem e venda de NFTs, compilado e deployado via Hardhat
4. **Blockchain**: Goerli ou Sepolia Testnet, acessada via RPC da Alchemy ou Infura
5. **Armazenamento**: JSONs servidos via API local (pode ser estendido para IPFS)

---

## 📦 Stack Tecnológica

| Camada | Stack / Ferramentas | Versão |
|--------|-------------------|---------|
| **Frontend** | React, Vite, Wagmi, RainbowKit, Tailwind CSS | React 18+ |
| **Backend** | Go, Fiber, REST API | Go 1.20+ |
| **Smart Contracts** | Solidity, Hardhat, OpenZeppelin | Solidity ^0.8.0 |
| **Blockchain** | Ethereum (Goerli / Sepolia) | - |
| **Infraestrutura** | Railway / Render (API), Vercel (Web) | - |
| **Wallet Support** | Metamask, WalletConnect | - |

---

## 📁 Estrutura do Projeto

```
nft-marketplace/
├── backend/                 # API Go
│   ├── main.go             # Entry point da aplicação
│   ├── routes/             # Definição de rotas
│   │   ├── nft.go         # Rotas para NFTs
│   │   └── transaction.go # Rotas para transações
│   ├── handlers/           # Lógica de negócio
│   │   └── nft_handler.go
│   ├── models/             # Modelos de dados
│   │   ├── nft.go
│   │   └── transaction.go
│   ├── middleware/         # Middlewares (CORS, etc.)
│   ├── config/             # Configurações
│   ├── go.mod              # Dependências Go
│   ├── Dockerfile          # Containerização
│   └── railway.json        # Deploy Railway
├── frontend/               # React App
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   │   ├── Header.tsx
│   │   │   └── NFTCard.tsx
│   │   ├── pages/          # Páginas da aplicação
│   │   │   ├── Home.tsx
│   │   │   ├── Marketplace.tsx
│   │   │   ├── NFTDetail.tsx
│   │   │   └── MyNFTs.tsx
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Utilitários
│   │   ├── App.tsx         # Componente principal
│   │   └── main.tsx        # Entry point
│   ├── package.json        # Dependências Node.js
│   ├── vite.config.ts      # Configuração Vite
│   ├── tailwind.config.js  # Configuração Tailwind
│   └── tsconfig.json       # Configuração TypeScript
├── contracts/              # Smart Contracts
│   ├── NFTToken.sol        # Contrato ERC721
│   ├── NFTMarketplace.sol  # Contrato principal
│   ├── hardhat.config.js   # Configuração Hardhat
│   ├── scripts/            # Scripts de deploy
│   │   └── deploy.js
│   ├── test/               # Testes dos contratos
│   └── package.json        # Dependências Hardhat
├── docs/                   # Documentação
│   ├── API.md             # Documentação da API
│   └── DEPLOYMENT.md      # Guia de deploy
├── docker-compose.yml      # Orquestração containers
├── Makefile               # Comandos de automação
├── setup.sh               # Script de setup
└── README.md              # Este arquivo
```

---

## 🛠️ Pré-requisitos

### 📋 Requisitos do Sistema
- **Node.js** 18+ e Yarn/NPM instalado
- **Go** 1.20+ com módulos habilitados
- **Git** para versionamento
- **Metamask** com testnet (Goerli/Sepolia) configurada

### 🔑 Contas Necessárias
- **Alchemy** ou **Infura** (RPC endpoint)
- **Vercel** (deploy frontend)
- **Railway** ou **Render** (deploy backend)
- **GitHub** (repositório e CI/CD)

### 💰 Recursos de Teste
- **Faucet da testnet** (ETH gratuito para testes)
- **Hardhat** para deploy dos contratos
- **Etherscan** para verificação de contratos

---

## 🚀 Setup Rápido

### 1. Clone e Setup Inicial
```bash
git clone <repository-url>
cd nft-marketplace

# Setup automático (Linux/Mac)
./setup.sh

# Ou setup manual
make setup
```

### 2. Configure as Variáveis de Ambiente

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

### 3. Deploy dos Smart Contracts

```bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

### 4. Inicie o Backend

```bash
cd backend
go mod tidy
go run main.go
```

### 5. Inicie o Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 URLs de Acesso

- **Frontend:** http://localhost:3000 (ou 3001 se 3000 estiver ocupado)
- **Backend API:** http://localhost:8080
- **API Health Check:** http://localhost:8080/health

---

## 📚 Endpoints da API

### NFTs
- `GET /api/v1/nfts` - Listar todos os NFTs
- `GET /api/v1/nfts/:id` - Obter NFT específico
- `GET /api/v1/nfts/:id/metadata` - Obter metadata ERC721
- `POST /api/v1/nfts` - Criar novo NFT
- `PUT /api/v1/nfts/:id` - Atualizar NFT
- `DELETE /api/v1/nfts/:id` - Deletar NFT

### Marketplace
- `GET /api/v1/nfts/marketplace/listings` - NFTs listados
- `POST /api/v1/nfts/:id/list` - Listar NFT
- `POST /api/v1/nfts/:id/buy` - Comprar NFT
- `DELETE /api/v1/nfts/:id/cancel-listing` - Cancelar listagem

### Transações
- `GET /api/v1/transactions` - Listar transações
- `GET /api/v1/transactions/:id` - Obter transação específica
- `GET /api/v1/transactions/user/:address` - Transações do usuário
- `GET /api/v1/transactions/nft/:tokenId` - Transações do NFT

---

## 🔧 Comandos Úteis

### Desenvolvimento
```bash
# Iniciar todos os serviços
make dev

# Apenas frontend
make frontend

# Apenas backend
make backend

# Testes
make test

# Build
make build
```

### Deploy
```bash
# Deploy smart contracts
make deploy-contracts

# Deploy backend
make deploy-backend

# Deploy frontend
make deploy-frontend
```

---

## 🔐 Segurança

### Smart Contracts
- **Proteção contra reentrancy** nos contratos
- **Validação de inputs** e verificações de segurança
- **Pausabilidade** para emergências
- **Ownership controls** para funções administrativas

### Backend
- **Sanitização de inputs** em todas as APIs
- **Rate limiting** para prevenir spam
- **CORS configurado** adequadamente
- **Validação de carteira** antes de operações sensíveis

### Frontend
- **Validação de carteira conectada** antes de interações
- **Error boundaries** para tratamento de erros
- **Loading states** para melhor UX
- **HTTPS obrigatório** em produção

---

## 🧪 Testes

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

## 🚀 Deploy

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy para Vercel via GitHub integration
```

### Backend (Railway/Render)
```bash
cd backend
# Configure as variáveis de ambiente
# Deploy via Railway ou Render dashboard
```

### Smart Contracts
```bash
cd contracts
npx hardhat run scripts/deploy.js --network mainnet
npx hardhat verify --network mainnet CONTRACT_ADDRESS
```

---

## 🏆 Diferenciais Técnicos

### Pontos Fortes
- **Projeto modular** com separação clara entre camadas
- **Código backend em Go** ideal para alta performance
- **Uso de padrões Ethereum** (ERC721) e metadata compatível
- **Integração real** com testnet via carteiras populares
- **Arquitetura extensível** para produção

### Performance
- **Cache Redis** para metadata de NFTs
- **Lazy loading** de imagens no frontend
- **Otimização de queries** no backend
- **CDN** para assets estáticos

---

## 🤝 Contribuição

1. **Fork** o projeto
2. **Crie uma branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra um Pull Request**

### Padrões de Código
- **Go**: Use `gofmt` e `golint`
- **React**: Use ESLint e Prettier
- **Solidity**: Use Solhint
- **Commits**: Use conventional commits

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🆘 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. **Verifique a documentação** em [docs/](docs/)
2. **Abra uma issue** no GitHub
3. **Consulte o guia** [QUICK-START.md](QUICK-START.md)
4. **Use o Makefile** para comandos comuns

---

## 🙏 Agradecimentos

- [OpenZeppelin](https://openzeppelin.com/) pelos contratos seguros
- [Wagmi](https://wagmi.sh/) pela integração Web3
- [RainbowKit](https://www.rainbowkit.com/) pela UI de carteiras
- [Fiber](https://gofiber.io/) pelo framework Go
- [Tailwind CSS](https://tailwindcss.com/) pelos estilos
- [Vite](https://vitejs.dev/) pela build tool moderna

---

## 📈 Roadmap

### Fase 1 - MVP ✅
- [x] Smart contracts básicos
- [x] API Go simples
- [x] Frontend React básico
- [x] Integração Web3

### Fase 2 - Melhorias 🚧
- [ ] Sistema de royalties
- [ ] Integração IPFS
- [ ] Dashboard analytics
- [ ] Testes E2E

### Fase 3 - Escalabilidade 🎯
- [ ] Layer 2 support
- [ ] Multi-chain
- [ ] Mobile app
- [ ] DAO governance

---

**🎯 Pronto para começar?** Siga as instruções de setup acima e comece a explorar o mundo dos NFTs! Para dúvidas específicas sobre implementação, consulte o [guia de desenvolvimento](ai-nft-marketplace.md).