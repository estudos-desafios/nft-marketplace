const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting deployment...");

  // Deploy NFTToken first
  console.log("📦 Deploying NFTToken...");
  const NFTToken = await hre.ethers.getContractFactory("NFTToken");
  const nftToken = await NFTToken.deploy();
  await nftToken.deployed();
  console.log("✅ NFTToken deployed to:", nftToken.address);

  // Deploy NFTMarketplace with NFTToken address
  console.log("🏪 Deploying NFTMarketplace...");
  const NFTMarketplace = await hre.ethers.getContractFactory("NFTMarketplace");
  const nftMarketplace = await NFTMarketplace.deploy(nftToken.address);
  await nftMarketplace.deployed();
  console.log("✅ NFTMarketplace deployed to:", nftMarketplace.address);

  // Verify contracts on Etherscan
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("🔍 Verifying contracts on Etherscan...");

    try {
      await hre.run("verify:verify", {
        address: nftToken.address,
        constructorArguments: [],
      });
      console.log("✅ NFTToken verified on Etherscan");
    } catch (error) {
      console.log("❌ Error verifying NFTToken:", error.message);
    }

    try {
      await hre.run("verify:verify", {
        address: nftMarketplace.address,
        constructorArguments: [nftToken.address],
      });
      console.log("✅ NFTMarketplace verified on Etherscan");
    } catch (error) {
      console.log("❌ Error verifying NFTMarketplace:", error.message);
    }
  }

  console.log("\n🎉 Deployment completed successfully!");
  console.log("📋 Contract Addresses:");
  console.log("   NFTToken:", nftToken.address);
  console.log("   NFTMarketplace:", nftMarketplace.address);
  console.log("\n📝 Next steps:");
  console.log("   1. Update your frontend with these contract addresses");
  console.log("   2. Update your backend with these contract addresses");
  console.log("   3. Test the marketplace functionality");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });