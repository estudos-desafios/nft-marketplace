package models

import (
	"time"
)

// NFT represents an NFT in the marketplace
type NFT struct {
	ID          uint      `json:"id" db:"id"`
	TokenID     uint64    `json:"tokenId" db:"token_id"`
	Name        string    `json:"name" db:"name"`
	Description string    `json:"description" db:"description"`
	ImageURL    string    `json:"imageUrl" db:"image_url"`
	TokenURI    string    `json:"tokenUri" db:"token_uri"`
	Owner       string    `json:"owner" db:"owner"`
	Creator     string    `json:"creator" db:"creator"`
	Price       string    `json:"price" db:"price"`
	IsListed    bool      `json:"isListed" db:"is_listed"`
	ListingID   *uint64   `json:"listingId,omitempty" db:"listing_id"`
	CreatedAt   time.Time `json:"createdAt" db:"created_at"`
	UpdatedAt   time.Time `json:"updatedAt" db:"updated_at"`
}

// NFTMetadata represents the ERC721 metadata structure
type NFTMetadata struct {
	Name        string                 `json:"name"`
	Description string                 `json:"description"`
	Image       string                 `json:"image"`
	ExternalURL string                 `json:"external_url,omitempty"`
	Attributes  []NFTAttribute         `json:"attributes,omitempty"`
	Properties  map[string]interface{} `json:"properties,omitempty"`
}

// NFTAttribute represents an attribute of an NFT
type NFTAttribute struct {
	TraitType string      `json:"trait_type"`
	Value     interface{} `json:"value"`
}

// CreateNFTRequest represents the request to create an NFT
type CreateNFTRequest struct {
	Name        string `json:"name" validate:"required"`
	Description string `json:"description" validate:"required"`
	ImageURL    string `json:"imageUrl" validate:"required,url"`
	TokenURI    string `json:"tokenUri" validate:"required"`
	Owner       string `json:"owner" validate:"required"`
	Creator     string `json:"creator" validate:"required"`
}

// UpdateNFTRequest represents the request to update an NFT
type UpdateNFTRequest struct {
	Name        *string `json:"name,omitempty"`
	Description *string `json:"description,omitempty"`
	ImageURL    *string `json:"imageUrl,omitempty"`
	Price       *string `json:"price,omitempty"`
	IsListed    *bool   `json:"isListed,omitempty"`
}

// NFTListResponse represents the response for listing NFTs
type NFTListResponse struct {
	NFTs       []NFT `json:"nfts"`
	Total      int   `json:"total"`
	Page       int   `json:"page"`
	Limit      int   `json:"limit"`
	TotalPages int   `json:"totalPages"`
}