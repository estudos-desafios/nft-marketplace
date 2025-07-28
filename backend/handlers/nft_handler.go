package handlers

import (
	"strconv"

	"github.com/gofiber/fiber/v2"
	"nft-marketplace/backend/models"
)

// NFTHandler handles NFT-related requests
type NFTHandler struct {
	// In a real app, you'd inject services here
}

// NewNFTHandler creates a new NFT handler
func NewNFTHandler() *NFTHandler {
	return &NFTHandler{}
}

// GetAllNFTs returns all NFTs with pagination
func (h *NFTHandler) GetAllNFTs(c *fiber.Ctx) error {
	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "10"))

	// Mock data for now - in real app, fetch from database
	nfts := []models.NFT{
		{
			ID:          1,
			TokenID:     1,
			Name:        "Cosmic Explorer #1",
			Description: "A rare cosmic explorer NFT with unique attributes",
			ImageURL:    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
			TokenURI:    "ipfs://QmExample1",
			Owner:       "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Creator:     "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Price:       "0.01",
			IsListed:    true,
		},
		{
			ID:          2,
			TokenID:     2,
			Name:        "Digital Art Masterpiece",
			Description: "An exquisite piece of digital art",
			ImageURL:    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
			TokenURI:    "ipfs://QmExample2",
			Owner:       "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Creator:     "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Price:       "0.02",
			IsListed:    true,
		},
		{
			ID:          3,
			TokenID:     3,
			Name:        "Blockchain Warrior",
			Description: "A fierce warrior from the blockchain realm",
			ImageURL:    "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
			TokenURI:    "ipfs://QmExample3",
			Owner:       "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Creator:     "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Price:       "0.015",
			IsListed:    false,
		},
	}

	response := models.NFTListResponse{
		NFTs:       nfts,
		Total:      len(nfts),
		Page:       page,
		Limit:      limit,
		TotalPages: 1,
	}

	return c.JSON(response)
}

// GetNFTByID returns a specific NFT by ID
func (h *NFTHandler) GetNFTByID(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid NFT ID",
		})
	}

	// Mock data - in real app, fetch from database
	nft := models.NFT{
		ID:          uint(id),
		TokenID:     uint64(id),
		Name:        "Cosmic Explorer #" + strconv.Itoa(id),
		Description: "A rare cosmic explorer NFT with unique attributes",
		ImageURL:    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
		TokenURI:    "ipfs://QmExample" + strconv.Itoa(id),
		Owner:       "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
		Creator:     "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
		Price:       "0.01",
		IsListed:    true,
	}

	return c.JSON(nft)
}

// CreateNFT creates a new NFT
func (h *NFTHandler) CreateNFT(c *fiber.Ctx) error {
	var req models.CreateNFTRequest

	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid request body",
		})
	}

	// In real app, validate and save to database
	nft := models.NFT{
		ID:          4, // Auto-generated in real app
		TokenID:     4,
		Name:        req.Name,
		Description: req.Description,
		ImageURL:    req.ImageURL,
		TokenURI:    req.TokenURI,
		Owner:       req.Owner,
		Creator:     req.Creator,
		Price:       "0",
		IsListed:    false,
	}

	return c.Status(201).JSON(nft)
}

// UpdateNFT updates an existing NFT
func (h *NFTHandler) UpdateNFT(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid NFT ID",
		})
	}

	var req models.UpdateNFTRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid request body",
		})
	}

	// Mock update - in real app, update in database
	nft := models.NFT{
		ID:          uint(id),
		TokenID:     uint64(id),
		Name:        "Updated NFT #" + strconv.Itoa(id),
		Description: "Updated description",
		ImageURL:    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
		TokenURI:    "ipfs://QmExample" + strconv.Itoa(id),
		Owner:       "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
		Creator:     "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
		Price:       "0.01",
		IsListed:    true,
	}

	return c.JSON(nft)
}

// DeleteNFT deletes an NFT
func (h *NFTHandler) DeleteNFT(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid NFT ID",
		})
	}

	// In real app, delete from database
	return c.JSON(fiber.Map{
		"message": "NFT deleted successfully",
		"id":      id,
	})
}

// GetNFTMetadata returns ERC721 metadata for an NFT
func (h *NFTHandler) GetNFTMetadata(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid NFT ID",
		})
	}

	metadata := models.NFTMetadata{
		Name:        "Cosmic Explorer #" + strconv.Itoa(id),
		Description: "A rare cosmic explorer NFT with unique attributes",
		Image:       "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
		ExternalURL: "https://nft-marketplace.com/nft/" + strconv.Itoa(id),
		Attributes: []models.NFTAttribute{
			{
				TraitType: "Rarity",
				Value:     "Legendary",
			},
			{
				TraitType: "Background",
				Value:     "Cosmic",
			},
			{
				TraitType: "Eyes",
				Value:     "Galaxy",
			},
		},
	}

	return c.JSON(metadata)
}

// GetListedNFTs returns only listed NFTs
func (h *NFTHandler) GetListedNFTs(c *fiber.Ctx) error {
	// Mock data - only listed NFTs
	nfts := []models.NFT{
		{
			ID:          1,
			TokenID:     1,
			Name:        "Cosmic Explorer #1",
			Description: "A rare cosmic explorer NFT with unique attributes",
			ImageURL:    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
			TokenURI:    "ipfs://QmExample1",
			Owner:       "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Creator:     "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Price:       "0.01",
			IsListed:    true,
		},
		{
			ID:          2,
			TokenID:     2,
			Name:        "Digital Art Masterpiece",
			Description: "An exquisite piece of digital art",
			ImageURL:    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
			TokenURI:    "ipfs://QmExample2",
			Owner:       "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Creator:     "0xEA454CBA3F72d0bc966C80875053fd8cb26ae80B",
			Price:       "0.02",
			IsListed:    true,
		},
	}

	return c.JSON(nfts)
}

// ListNFT lists an NFT for sale
func (h *NFTHandler) ListNFT(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid NFT ID",
		})
	}

	var req struct {
		Price string `json:"price"`
	}

	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid request body",
		})
	}

	// In real app, interact with smart contract
	return c.JSON(fiber.Map{
		"message": "NFT listed successfully",
		"nftId":   id,
		"price":   req.Price,
	})
}

// BuyNFT buys an NFT
func (h *NFTHandler) BuyNFT(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid NFT ID",
		})
	}

	// In real app, interact with smart contract
	return c.JSON(fiber.Map{
		"message": "NFT purchased successfully",
		"nftId":   id,
		"txHash":  "0x1234567890abcdef...",
	})
}

// CancelListing cancels an NFT listing
func (h *NFTHandler) CancelListing(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   true,
			"message": "Invalid NFT ID",
		})
	}

	// In real app, interact with smart contract
	return c.JSON(fiber.Map{
		"message": "Listing cancelled successfully",
		"nftId":   id,
	})
}