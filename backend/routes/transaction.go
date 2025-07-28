package routes

import (
	"github.com/gofiber/fiber/v2"
	"nft-marketplace/backend/handlers"
)

// SetupTransactionRoutes sets up transaction-related routes
func SetupTransactionRoutes(router fiber.Router) {
	txHandler := handlers.NewTransactionHandler()

	// Transaction routes
	transactions := router.Group("/transactions")
	transactions.Get("/", txHandler.GetAllTransactions)
	transactions.Get("/:id", txHandler.GetTransactionByID)
	transactions.Get("/user/:address", txHandler.GetTransactionsByUser)
	transactions.Get("/nft/:tokenId", txHandler.GetTransactionsByNFT)
}