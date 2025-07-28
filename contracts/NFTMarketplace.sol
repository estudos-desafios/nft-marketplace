// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./NFTToken.sol";

contract NFTMarketplace is ReentrancyGuard, Pausable, Ownable {
    NFTToken public nftToken;

    // Marketplace fee (2.5%)
    uint256 public marketplaceFee = 250; // 2.5% = 250 basis points
    uint256 public constant BASIS_POINTS = 10000;

    // Listing structure
    struct Listing {
        address seller;
        uint256 price;
        bool isActive;
        uint256 listingId;
    }

    // Mapping from tokenId to listing
    mapping(uint256 => Listing) public listings;

    // Mapping from listingId to tokenId
    mapping(uint256 => uint256) public listingIdToTokenId;

    // Counter for listing IDs
    uint256 private _listingIdCounter;

    // Events
    event NFTListed(uint256 indexed tokenId, uint256 indexed listingId, address indexed seller, uint256 price);
    event NFTSold(uint256 indexed tokenId, uint256 indexed listingId, address indexed buyer, uint256 price);
    event ListingCancelled(uint256 indexed tokenId, uint256 indexed listingId, address indexed seller);
    event MarketplaceFeeUpdated(uint256 newFee);

    constructor(address _nftTokenAddress) {
        nftToken = NFTToken(_nftTokenAddress);
        _listingIdCounter = 1;
    }

    /**
     * @dev List an NFT for sale
     * @param tokenId The ID of the NFT to list
     * @param price The price in wei
     */
    function listNFT(uint256 tokenId, uint256 price)
        external
        whenNotPaused
        nonReentrant
    {
        require(price > 0, "Price must be greater than 0");
        require(nftToken.ownerOf(tokenId) == msg.sender, "You don't own this NFT");
        require(nftToken.getApproved(tokenId) == address(this) ||
                nftToken.isApprovedForAll(msg.sender, address(this)),
                "NFT not approved for marketplace");
        require(!listings[tokenId].isActive, "NFT already listed");

        uint256 listingId = _listingIdCounter++;

        listings[tokenId] = Listing({
            seller: msg.sender,
            price: price,
            isActive: true,
            listingId: listingId
        });

        listingIdToTokenId[listingId] = tokenId;

        emit NFTListed(tokenId, listingId, msg.sender, price);
    }

    /**
     * @dev Buy an NFT from the marketplace
     * @param tokenId The ID of the NFT to buy
     */
    function buyNFT(uint256 tokenId)
        external
        payable
        whenNotPaused
        nonReentrant
    {
        Listing storage listing = listings[tokenId];
        require(listing.isActive, "NFT not listed for sale");
        require(msg.value == listing.price, "Incorrect price");
        require(msg.sender != listing.seller, "Seller cannot buy their own NFT");

        address seller = listing.seller;
        uint256 listingId = listing.listingId;

        // Calculate fees
        uint256 marketplaceFeeAmount = (listing.price * marketplaceFee) / BASIS_POINTS;
        uint256 sellerAmount = listing.price - marketplaceFeeAmount;

        // Transfer NFT to buyer
        nftToken.safeTransferFrom(seller, msg.sender, tokenId);

        // Transfer funds
        payable(seller).transfer(sellerAmount);
        payable(owner()).transfer(marketplaceFeeAmount);

        // Remove listing
        delete listings[tokenId];
        delete listingIdToTokenId[listingId];

        emit NFTSold(tokenId, listingId, msg.sender, listing.price);
    }

    /**
     * @dev Cancel a listing
     * @param tokenId The ID of the NFT to cancel listing
     */
    function cancelListing(uint256 tokenId)
        external
        whenNotPaused
        nonReentrant
    {
        Listing storage listing = listings[tokenId];
        require(listing.isActive, "NFT not listed");
        require(listing.seller == msg.sender, "Only seller can cancel listing");

        uint256 listingId = listing.listingId;

        delete listings[tokenId];
        delete listingIdToTokenId[listingId];

        emit ListingCancelled(tokenId, listingId, msg.sender);
    }

    /**
     * @dev Get listing details
     * @param tokenId The ID of the NFT
     * @return seller, price, isActive, listingId
     */
    function getListing(uint256 tokenId)
        external
        view
        returns (address seller, uint256 price, bool isActive, uint256 listingId)
    {
        Listing storage listing = listings[tokenId];
        return (listing.seller, listing.price, listing.isActive, listing.listingId);
    }

    /**
     * @dev Check if an NFT is listed
     * @param tokenId The ID of the NFT
     * @return True if listed, false otherwise
     */
    function isListed(uint256 tokenId) external view returns (bool) {
        return listings[tokenId].isActive;
    }

    /**
     * @dev Update marketplace fee (only owner)
     * @param newFee New fee in basis points
     */
    function updateMarketplaceFee(uint256 newFee) external onlyOwner {
        require(newFee <= 1000, "Fee cannot exceed 10%");
        marketplaceFee = newFee;
        emit MarketplaceFeeUpdated(newFee);
    }

    /**
     * @dev Pause marketplace (only owner)
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @dev Unpause marketplace (only owner)
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @dev Withdraw accumulated fees (only owner)
     */
    function withdrawFees() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No fees to withdraw");
        payable(owner()).transfer(balance);
    }

    /**
     * @dev Get total number of listings
     */
    function getTotalListings() external view returns (uint256) {
        return _listingIdCounter - 1;
    }
}