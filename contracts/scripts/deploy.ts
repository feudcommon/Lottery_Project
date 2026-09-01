import { network } from "hardhat";

// Hardhat 3 no longer exports `ethers` directly from "hardhat" the way
// Hardhat 2 did — you get it by creating a network connection for whichever
// network was selected via `--network <name>` on the CLI (falls back to
// the default network if no flag was passed). `network.connect()` also
// exists but is deprecated in favor of `network.create()` as of Hardhat 3.9.
const { ethers } = await network.create();

async function main() {
  console.log("🚀 Deploying Lucky Loop Token (LLT)...");
  // deployment address 0x290483A8fC8ed76647dA75260eb2a2594B5330a2
  // rpc url https://mainnet-rpc.scai.network
  // chain id 34(0x22)
  // explorer url https://explorer.securechain.ai
  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📍 Deploying from:", deployer.address);

  // Deploy contract
  const LuckyLoopToken = await ethers.getContractFactory("LuckyLoopToken");
  const token = await LuckyLoopToken.deploy();

  await token.waitForDeployment();
  const contractAddress = await token.getAddress();

  console.log("✅ Lucky Loop Token deployed to:", contractAddress);

  // Log deployment info
  console.log("\n📋 Deployment Info:");
  console.log("═".repeat(50));
  console.log("Contract Address:", contractAddress);
  console.log("Deployer Address:", deployer.address);
  console.log("Network:", (await ethers.provider.getNetwork()).name);
  console.log("═".repeat(50));

  // Save deployment info to .env
  console.log("\n📝 Add to your .env file:");
  console.log(`LLT_CONTRACT_ADDRESS=${contractAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });