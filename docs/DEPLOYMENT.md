# 🚀 Guia de Deploy

Guia completo para fazer deploy do NFT Marketplace em produção.

## 📋 Pré-requisitos

- Conta no **Vercel** (frontend)
- Conta no **Railway** ou **Render** (backend)
- Conta no **Alchemy** ou **Infura** (RPC)
- Conta no **Etherscan** (verificação de contratos)
- **ETH real** para deploy dos contratos

## 🔧 Configuração dos Smart Contracts

### 1. Prepare as variáveis de ambiente

Crie um arquivo `.env` na pasta `contracts/`:

```env
# RPC URLs
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR-PROJECT-ID
MAINNET_RPC_URL=https://mainnet.infura.io/v3/YOUR-PROJECT-ID

# Private Key (sem 0x)
PRIVATE_KEY=your_private_key_here

# Etherscan API Key
ETHERSCAN_API_KEY=your_etherscan_api_key

# Gas Reporter
REPORT_GAS=true
```

### 2. Deploy na Sepolia (testnet)

```bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

### 3. Verificar contratos no Etherscan

```bash
npx hardhat verify --network sepolia CONTRACT_ADDRESS
```

### 4. Deploy na Mainnet (produção)

```bash
npx hardhat run scripts/deploy.js --network mainnet
npx hardhat verify --network mainnet CONTRACT_ADDRESS
```

## 🌐 Deploy do Backend

### Railway

1. **Conecte seu repositório:**
   - Vá para [Railway](https://railway.app/)
   - Conecte seu repositório GitHub
   - Selecione a pasta `backend/`

2. **Configure as variáveis de ambiente:**
```env
PORT=8080
ENV=production
DATABASE_URL=your_postgresql_url
REDIS_URL=your_redis_url
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR-PROJECT-ID
CONTRACT_ADDRESS=your_deployed_contract_address
JWT_SECRET=your_jwt_secret_key
ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
```

3. **Deploy:**
   - Railway detectará automaticamente que é um projeto Go
   - O deploy acontecerá automaticamente

### Render

1. **Crie um novo Web Service:**
   - Vá para [Render](https://render.com/)
   - Conecte seu repositório
   - Selecione a pasta `backend/`

2. **Configure o build:**
   - **Build Command:** `go mod tidy && go build -o main .`
   - **Start Command:** `./main`

3. **Configure as variáveis de ambiente** (mesmas do Railway)

## 🎨 Deploy do Frontend

### Vercel

1. **Conecte seu repositório:**
   - Vá para [Vercel](https://vercel.com/)
   - Conecte seu repositório GitHub
   - Selecione a pasta `frontend/`

2. **Configure as variáveis de ambiente:**
```env
VITE_API_URL=https://your-backend-url.railway.app
VITE_NFT_TOKEN_ADDRESS=your_nft_token_contract_address
VITE_MARKETPLACE_ADDRESS=your_marketplace_contract_address
VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
VITE_CHAIN_ID=11155111
VITE_RPC_URL=https://sepolia.infura.io/v3/YOUR-PROJECT-ID
```

3. **Deploy:**
   - Vercel detectará automaticamente que é um projeto Vite
   - O deploy acontecerá automaticamente

## 🔗 Configuração de Domínios

### Backend (Railway/Render)

1. **Domínio customizado:**
   - Vá para as configurações do projeto
   - Adicione um domínio customizado
   - Configure os registros DNS

2. **SSL:**
   - SSL é configurado automaticamente

### Frontend (Vercel)

1. **Domínio customizado:**
   - Vá para as configurações do projeto
   - Adicione um domínio customizado
   - Configure os registros DNS

2. **SSL:**
   - SSL é configurado automaticamente

## 🔒 Configurações de Segurança

### Backend

1. **CORS:**
```go
app.Use(cors.New(cors.Config{
    AllowOrigins: "https://your-frontend-domain.com",
    AllowHeaders: "Origin, Content-Type, Accept, Authorization",
    AllowMethods: "GET, POST, PUT, DELETE, OPTIONS",
}))
```

2. **Rate Limiting:**
```go
// Implemente rate limiting
app.Use(limiter.New(limiter.Config{
    Max:        100,
    Expiration: 1 * time.Minute,
}))
```

3. **Security Headers:**
```go
app.Use(helmet.New())
```

### Frontend

1. **Environment Variables:**
   - Nunca commite arquivos `.env` com secrets
   - Use variáveis de ambiente do Vercel

2. **Content Security Policy:**
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';">
```

## 📊 Monitoramento

### Backend

1. **Logs:**
   - Railway/Render fornecem logs automáticos
   - Configure alertas para erros

2. **Métricas:**
   - Use ferramentas como DataDog ou New Relic
   - Monitore performance e erros

### Frontend

1. **Analytics:**
   - Configure Google Analytics
   - Use Vercel Analytics

2. **Error Tracking:**
   - Configure Sentry para tracking de erros
   - Monitore performance

## 🔄 CI/CD

### GitHub Actions

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        uses: railway/deploy@v1
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🧪 Testes em Produção

### Checklist

- [ ] Smart contracts deployados e verificados
- [ ] Backend funcionando com domínio customizado
- [ ] Frontend funcionando com domínio customizado
- [ ] CORS configurado corretamente
- [ ] Variáveis de ambiente configuradas
- [ ] SSL funcionando
- [ ] Rate limiting ativo
- [ ] Logs configurados
- [ ] Monitoramento ativo

### Testes Manuais

1. **Conectar carteira**
2. **Listar NFTs**
3. **Comprar NFT**
4. **Listar NFT para venda**
5. **Verificar transações**

## 🆘 Troubleshooting

### Problemas Comuns

1. **CORS Errors:**
   - Verifique se o domínio do frontend está na lista de origens permitidas

2. **Contract Not Found:**
   - Verifique se o endereço do contrato está correto
   - Confirme se o contrato foi deployado na rede correta

3. **RPC Errors:**
   - Verifique se a URL do RPC está correta
   - Confirme se você tem créditos suficientes no Alchemy/Infura

4. **Build Errors:**
   - Verifique se todas as dependências estão instaladas
   - Confirme se as versões das dependências são compatíveis

## 📞 Suporte

Para problemas de deploy:

1. Verifique os logs do Railway/Render/Vercel
2. Teste localmente primeiro
3. Verifique as variáveis de ambiente
4. Abra uma issue no repositório

---

**🎉 Parabéns!** Seu NFT Marketplace está em produção!