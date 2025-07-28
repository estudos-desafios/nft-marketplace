# 📚 API Documentation

Documentação completa da API REST do NFT Marketplace.

## 🌐 Base URL

```
http://localhost:8080/api/v1
```

## 🔐 Autenticação

A API não requer autenticação para endpoints públicos. Para operações sensíveis, a validação é feita através da assinatura da carteira.

## 📋 Endpoints

### NFTs

#### Listar todos os NFTs
```http
GET /nfts
```

**Query Parameters:**
- `page` (optional): Número da página (default: 1)
- `limit` (optional): Itens por página (default: 10)

**Response:**
```json
{
  "nfts": [
    {
      "id": 1,
      "tokenId": 1,
      "name": "Cosmic Explorer #1",
      "description": "A rare cosmic explorer NFT",
      "imageUrl": "https://example.com/image.jpg",
      "tokenUri": "ipfs://QmExample1",
      "owner": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
      "creator": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
      "price": "0.01",
      "isListed": true,
      "listingId": 1,
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

#### Obter NFT específico
```http
GET /nfts/{id}
```

**Response:**
```json
{
  "id": 1,
  "tokenId": 1,
  "name": "Cosmic Explorer #1",
  "description": "A rare cosmic explorer NFT",
  "imageUrl": "https://example.com/image.jpg",
  "tokenUri": "ipfs://QmExample1",
  "owner": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
  "creator": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
  "price": "0.01",
  "isListed": true,
  "listingId": 1,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Obter metadata ERC721
```http
GET /nfts/{id}/metadata
```

**Response:**
```json
{
  "name": "Cosmic Explorer #1",
  "description": "A rare cosmic explorer NFT",
  "image": "https://example.com/image.jpg",
  "external_url": "https://nft-marketplace.com/nft/1",
  "attributes": [
    {
      "trait_type": "Rarity",
      "value": "Legendary"
    },
    {
      "trait_type": "Background",
      "value": "Cosmic"
    }
  ]
}
```

#### Criar novo NFT
```http
POST /nfts
```

**Request Body:**
```json
{
  "name": "New NFT",
  "description": "A new NFT",
  "imageUrl": "https://example.com/image.jpg",
  "tokenUri": "ipfs://QmExample",
  "owner": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
  "creator": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B"
}
```

#### Atualizar NFT
```http
PUT /nfts/{id}
```

**Request Body:**
```json
{
  "name": "Updated NFT",
  "description": "Updated description",
  "price": "0.02",
  "isListed": true
}
```

#### Deletar NFT
```http
DELETE /nfts/{id}
```

### Marketplace

#### Listar NFTs disponíveis
```http
GET /nfts/marketplace/listings
```

**Response:**
```json
[
  {
    "id": 1,
    "tokenId": 1,
    "name": "Cosmic Explorer #1",
    "description": "A rare cosmic explorer NFT",
    "imageUrl": "https://example.com/image.jpg",
    "owner": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
    "creator": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
    "price": "0.01",
    "isListed": true
  }
]
```

#### Listar NFT para venda
```http
POST /nfts/{id}/list
```

**Request Body:**
```json
{
  "price": "0.01"
}
```

#### Comprar NFT
```http
POST /nfts/{id}/buy
```

**Request Body:**
```json
{
  "buyer": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
  "price": "0.01"
}
```

#### Cancelar listagem
```http
DELETE /nfts/{id}/cancel-listing
```

### Transações

#### Listar todas as transações
```http
GET /transactions
```

**Query Parameters:**
- `page` (optional): Número da página (default: 1)
- `limit` (optional): Itens por página (default: 10)

**Response:**
```json
{
  "transactions": [
    {
      "id": 1,
      "txHash": "0x1234567890abcdef...",
      "type": "mint",
      "tokenId": 1,
      "from": "0x0000000000000000000000000000000000000000",
      "to": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
      "price": "0",
      "blockNum": 12345678,
      "timestamp": 1640995200
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

#### Obter transação específica
```http
GET /transactions/{id}
```

#### Transações do usuário
```http
GET /transactions/user/{address}
```

#### Transações do NFT
```http
GET /transactions/nft/{tokenId}
```

## 🔄 Códigos de Status

- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Requisição inválida
- `404` - Não encontrado
- `500` - Erro interno do servidor

## 📝 Exemplos de Uso

### JavaScript/TypeScript

```javascript
// Listar NFTs
const response = await fetch('http://localhost:8080/api/v1/nfts');
const data = await response.json();
console.log(data.nfts);

// Criar NFT
const newNFT = await fetch('http://localhost:8080/api/v1/nfts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'My NFT',
    description: 'A cool NFT',
    imageUrl: 'https://example.com/image.jpg',
    tokenUri: 'ipfs://QmExample',
    owner: '0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B',
    creator: '0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B'
  })
});
```

### cURL

```bash
# Listar NFTs
curl -X GET "http://localhost:8080/api/v1/nfts"

# Obter NFT específico
curl -X GET "http://localhost:8080/api/v1/nfts/1"

# Criar NFT
curl -X POST "http://localhost:8080/api/v1/nfts" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My NFT",
    "description": "A cool NFT",
    "imageUrl": "https://example.com/image.jpg",
    "tokenUri": "ipfs://QmExample",
    "owner": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
    "creator": "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B"
  }'
```

## 🚀 Rate Limiting

A API implementa rate limiting para prevenir abuso:
- 100 requests por minuto por IP
- 1000 requests por hora por IP

## 🔒 Segurança

- Validação de entrada em todos os endpoints
- Sanitização de dados
- CORS configurado para origens permitidas
- Headers de segurança implementados

## 📞 Suporte

Para dúvidas sobre a API:
1. Verifique esta documentação
2. Teste os endpoints usando os exemplos
3. Abra uma issue no repositório