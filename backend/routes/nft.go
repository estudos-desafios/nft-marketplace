package routes

import (
	"nft-marketplace/backend/handlers"

	"github.com/gofiber/fiber/v2"
)

// SetupNFTRoutes sets up NFT-related routes
func SetupNFTRoutes(router fiber.Router) {
	nftHandler := handlers.NewNFTHandler()

	// NFT routes
	nfts := router.Group("/nfts")
	nfts.Get("/", nftHandler.GetAllNFTs)
	nfts.Get("/:id", nftHandler.GetNFTByID)
	nfts.Post("/", nftHandler.CreateNFT)
	nfts.Put("/:id", nftHandler.UpdateNFT)
	nfts.Delete("/:id", nftHandler.DeleteNFT)

	// Metadata routes
	nfts.Get("/:id/metadata", nftHandler.GetNFTMetadata)

	// Marketplace routes
	nfts.Get("/marketplace/listings", nftHandler.GetListedNFTs)
	nfts.Post("/:id/list", nftHandler.ListNFT)
	nfts.Post("/:id/buy", nftHandler.BuyNFT)
	nfts.Delete("/:id/cancel-listing", nftHandler.CancelListing)
}
