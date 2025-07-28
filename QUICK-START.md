# 🚀 Quick Start - NFT Marketplace

## ⚡ Setup Rápido (5 minutos)

### 1. **Setup Automático**
```bash
# Execute o script de setup
./setup-local.sh
```

### 2. **Configuração Manual (se necessário)**

#### Backend
```bash
cd backend
cp env.example .env
go mod tidy
go run main.go
```

#### Frontend
```bash
cd frontend
cp env.example .env
npm install
npm run dev
```

## 🧪 **Teste Rápido (Sem Blockchain)**

### 1. **Teste o Backend**
```bash
cd backend
go run main.go
```

**Teste a API:**
- Health Check: http://localhost:8080/health
- Listar NFTs: http://localhost:8080/api/v1/nfts
- NFT específico: http://localhost:8080/api/v1/nfts/1

### 2. **Teste o Frontend**
```bash
cd frontend
npm run dev
```

**Acesse:** http://localhost:3000

## 🎯 **O que você pode testar agora:**

### ✅ **Funcionalidades Disponíveis (Mock Data)**
- ✅ Visualizar lista de NFTs
- ✅ Ver detalhes de cada NFT
- ✅ Interface de conexão com carteira
- ✅ Navegação entre páginas
- ✅ API REST funcionando

### 🔄 **Funcionalidades que precisam de configuração blockchain:**
- 🔄 Comprar NFTs (precisa de carteira conectada)
- 🔄 Listar NFTs para venda
- 🔄 Transações reais na blockchain

## 📱 **Interface do Usuário**

### **Páginas Disponíveis:**
1. **Home** (`/`) - Página inicial com overview
2. **Marketplace** (`/marketplace`) - Lista todos os NFTs
3. **NFT Detail** (`/nft/:id`) - Detalhes de um NFT específico
4. **My NFTs** (`/my-nfts`) - NFTs do usuário (precisa de carteira)

### **Componentes:**
- **Header** - Navegação e conexão de carteira
- **NFTCard** - Card de exibição de NFT
- **ConnectButton** - Botão de conexão com carteira

## 🔧 **Configuração para Teste Completo**

### **1. Configurar Carteira (Metamask)**
1. Instale o Metamask
2. Adicione a rede Sepolia Testnet
3. Obtenha ETH de teste: https://sepoliafaucet.com/

### **2. Configurar Variáveis de Ambiente**

#### Backend (.env)
```env
PORT=8080
ENV=development
CORS_ORIGIN=http://localhost:3000
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:8080
VITE_CHAIN_ID=11155111
```

### **3. Deploy dos Smart Contracts (Opcional)**
```bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

## 🐛 **Solução de Problemas**

### **Backend não inicia:**
```bash
cd backend
go mod tidy
go run main.go
```

### **Frontend não inicia:**
```bash
cd frontend
npm install
npm run dev
```

### **Erro de CORS:**
- Verifique se o backend está rodando na porta 8080
- Verifique se o frontend está rodando na porta 3000

### **Carteira não conecta:**
- Verifique se o Metamask está instalado
- Verifique se está na rede Sepolia
- Verifique se tem ETH de teste

## 📊 **Endpoints da API para Teste**

### **GET /health**
```bash
curl http://localhost:8080/health
```

### **GET /api/v1/nfts**
```bash
curl http://localhost:8080/api/v1/nfts
```

### **GET /api/v1/nfts/1**
```bash
curl http://localhost:8080/api/v1/nfts/1
```

### **GET /api/v1/nfts/1/metadata**
```bash
curl http://localhost:8080/api/v1/nfts/1/metadata
```

## 🎉 **Próximos Passos**

1. **Teste a interface** - Navegue pelas páginas
2. **Conecte uma carteira** - Use Metamask com Sepolia
3. **Teste as transações** - Compre NFTs (precisa de ETH de teste)
4. **Personalize** - Modifique cores, textos, imagens
5. **Adicione funcionalidades** - Search, filtros, etc.

---

**🎯 Pronto para testar? Execute `./setup-local.sh` e comece!**