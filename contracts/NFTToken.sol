// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract NFTToken is ERC721, ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;

    Counters.Counter private _tokenIds;

    // Mapping from token ID to creator address
    mapping(uint256 => address) private _creators;

    // Events
    event NFTMinted(uint256 indexed tokenId, address indexed creator, string tokenURI);

    constructor() ERC721("NFT Marketplace Token", "NMT") {
        _tokenIds.increment(); // Start from 1
    }

    /**
     * @dev Mints a new NFT
     * @param recipient Address that will receive the NFT
     * @param tokenURI URI of the token metadata
     * @return tokenId The ID of the newly minted token
     */
    function mintNFT(address recipient, string memory tokenURI)
        public
        returns (uint256)
    {
        uint256 newTokenId = _tokenIds.current();
        _tokenIds.increment();

        _mint(recipient, newTokenId);
        _setTokenURI(newTokenId, tokenURI);
        _creators[newTokenId] = msg.sender;

        emit NFTMinted(newTokenId, msg.sender, tokenURI);

        return newTokenId;
    }

    /**
     * @dev Returns the creator of a token
     * @param tokenId The ID of the token
     * @return The address of the creator
     */
    function getCreator(uint256 tokenId) public view returns (address) {
        require(_exists(tokenId), "Token does not exist");
        return _creators[tokenId];
    }

    /**
     * @dev Returns the current token ID counter
     */
    function getCurrentTokenId() public view returns (uint256) {
        return _tokenIds.current();
    }

    // Override required functions
    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}