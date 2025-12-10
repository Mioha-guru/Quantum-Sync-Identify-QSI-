// ===== Quantum-Sync Identity – Frontend (Wave 3) =====

// 1️⃣ QSIRegistry address on BlockDAG Awakening Testnet
//    ⚠️ IMPORTANT: REPLACE this string with your NEW registry address
//    after you redeploy QSIRegistry.sol on BlockDAG IDE.
const registryAddress = "0x16d030A888E4c18EadC8DfD0034fa8B1c309a616";

// 2️⃣ Minimal ABI for QSIRegistry
const registryABI = [
  // Read: wallet -> identity contract
  "function identities(address user) view returns (address)",
  // Write: deploy a fresh QSICore identity
  "function registerIdentity() external returns (address)",
  // Event (handy for future UI / analytics)
  "event IdentityRegistered(address indexed user, address identity)"
];

let provider;
let signer;
let userAddress;

// Grab DOM elements
const connectBtn = document.getElementById("connectWalletBtn");
const walletStatusEl = document.getElementById("walletStatus");
const identitySectionEl = document.getElementById("identitySection");
const identityAddressEl = document.getElementById("identityAddress");
const registerBtn = document.getElementById("registerBtn");
const actionStatusEl = document.getElementById("actionStatus");

// Helper: safely set text on an element
function setStatus(el, msg) {
  if (!el) return;
  el.textContent = msg;
}

// ------------- CONNECT WALLET -------------
connectBtn.onclick = async () => {
  try {
    // 1) Check wallet extension
    if (typeof window.ethereum === "undefined") {
      alert("Please install MetaMask or a compatible EVM wallet extension.");
      return;
    }

    // 2) Wrap it with ethers.js
    provider = new ethers.providers.Web3Provider(window.ethereum);

    // 3) Request account access
    await provider.send("eth_requestAccounts", []);
    signer = provider.getSigner();
    userAddress = await signer.getAddress();

    // 4) Show connected status + chain id (debug-friendly)
    const network = await provider.getNetwork();
    setStatus(
      walletStatusEl,
      `Connected: ${userAddress}  |  chainId: ${network.chainId}`
    );

    // 5) Reveal identity section and load current mapping
    identitySectionEl.classList.remove("hidden");
    await checkIdentity();
  } catch (err) {
    console.error("Error connecting wallet:", err);
    setStatus(
      walletStatusEl,
      "Error connecting wallet. Open DevTools → Console for details."
    );
  }
};

// ------------- READ IDENTITY (view) -------------

async function checkIdentity() {
  try {
    if (!provider || !userAddress) {
      setStatus(identityAddressEl, "Wallet not connected.");
      return;
    }

    const registry = new ethers.Contract(registryAddress, registryABI, provider);
    const identityAddr = await registry.identities(userAddress);

    const zeroAddress = "0x0000000000000000000000000000000000000000";

    if (!identityAddr || identityAddr.toLowerCase() === zeroAddress.toLowerCase()) {
      setStatus(identityAddressEl, "No identity registered yet.");
      
      // Button should allow registration
      registerBtn.disabled = false;
      registerBtn.textContent = "Register Identity";
      registerBtn.classList.remove("disabled");
    } else {
      setStatus(identityAddressEl, identityAddr);

      // Button should become disabled after identity exists
      registerBtn.disabled = true;
      registerBtn.textContent = "Identity Registered";
      registerBtn.classList.add("disabled");
    }
  } catch (err) {
    console.error("Error reading identity:", err);
    setStatus(identityAddressEl, "Failed to read identity.");
  }
}



// ------------- REGISTER IDENTITY (transaction) -------------
registerBtn.onclick = async () => {
  try {
    if (!signer || !userAddress) {
      setStatus(actionStatusEl, "Please connect your wallet first.");
      return;
    }

    setStatus(actionStatusEl, "Sending registration transaction...");

    const registryWithSigner = new ethers.Contract(
      registryAddress,
      registryABI,
      signer
    );

    const tx = await registryWithSigner.registerIdentity();
    setStatus(actionStatusEl, `Waiting for confirmation… tx: ${tx.hash}`);

    const receipt = await tx.wait();
    setStatus(
      actionStatusEl,
      `Identity registered in block ${receipt.blockNumber}. Refreshing…`
    );

    // Reload mapping to show the new identity address
    await checkIdentity();
  } catch (err) {
    console.error("Error registering identity:", err);
    setStatus(
      actionStatusEl,
      "Failed to register identity. See DevTools → Console for details."
    );
  }
};
