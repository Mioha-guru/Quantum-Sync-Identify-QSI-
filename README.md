# Quantum-Sync Identity (QSI)

**Tagline:**  
The world’s first living, AI-powered identity protocol (Human Progress Identity - HPI)


## 📌 Overview
Quantum-Sync Identity (QSI) introduces a **self-evolving, AI-driven digital identity** that grows and adapts as the user progresses in real life.  
Unlike traditional digital identity systems which are static and limited, QSI enables:

- Dynamic identity evolution  
- Skill, behavior, achievement, and integrity modules  
- AI-assisted scoring and oracle validation  
- Verifiable human progress  
- Interoperability with Web3, DeFi, AI agents, and digital ecosystems  

QSI is built to become the **universal identity layer** for next-generation decentralized and AI-enhanced systems.


## 📌 Wave 1 Deliverables (Completed)
This repository contains all Wave 1 requirements:

### ✔️ Project idea brief  
Located inside:  
`QSI_Full_Project_Documentation_v1.pdf`

### ✔️ Whitepaper  
Located inside:  
`QSI_Whitepaper.pdf`

### ✔️ GitHub Repository Initialization  
This current repository.

### ✔️ Architecture Outline  
Located in the `docs/architecture-diagram.png`

### ✔️ Contract Scaffolds  
Located in the `/contracts` folder.


## 📁 Folder Structure

qsi-identity/
│
├── README.md
├── QSI_Whitepaper.pdf
├── QSI_Full_Project_Documentation_v1.pdf
│
├── docs/
│ ├── architecture-diagram.png
│ └── wave1-overview.md
│
├── contracts/
│ ├── QSICore.sol
│ ├── QSIRegistry.sol
│ ├── EvolutionEngine.sol
│ ├── modules/
│ │ ├── SkillModule.sol
│ │ ├── AchievementModule.sol
│ │ ├── BehaviorModule.sol
│ │ └── IntegrityModule.sol
│ └── interfaces/
│ ├── IQSICore.sol
│ ├── IQSIRegistry.sol
│ └── IModule.sol
│
└── scripts/
├── deploy.js
└── config-example.json


## 📌 Architecture Diagram
Your architecture diagram clearly shows:

- QSI Registry  
- QSI Core  
- Modules (Skill, Achievement, Behavior, Integrity)  
- Evolution Engine  
- AI Oracle + Validators  

Located at:  
`docs/architecture-diagram.png`


## 📌 Wave 2 Deliverables (Functional Architecture + Live Deployment)

All QSI core components and identity modules have been successfully deployed on the **BlockDAG Awakening Testnet** and verified on-chain.

### 🔐 Contract Addresses (Verified)

#### 🔹 Core Layer

| Contract           | Address                                                          |
|--------------------|------------------------------------------------------------------|
| QSIRegistry.sol    | `0x16d030A888E4c18EadC8DfD0034fa8B1c309a616`                     |
| QSICore.sol        | `0xbb5323427AAf8bd6f903764c812d68d4bFE96869`                     |
| EvolutionEngine.sol| `0xDf898d641E805D4aBdC2F22798c24BdCd6866D87`                     |

#### 🔹 Modular Human Identity Layer

| Module                 | Purpose                                          | Address                                                          |
|------------------------|--------------------------------------------------|------------------------------------------------------------------|
| AchievementModule.sol  | Captures measurable milestones and progress      | `0xCd7f6bC02386c8dae780589863C10f3ABA18f7C9`                     |
| BehaviorModule.sol     | Tracks community & behavioral impact             | `0x2aE563170B004cFDeCC2e034FD951eb2fd71D15b`                     |
| IntegrityModule.sol    | Evaluates moral consistency & trustworthiness    | `0x9f784b0F86dc026c82E5ED8594d24D578b00f29e`                     |
| SkillModule.sol        | Measures technical competence & abilities        | `0x65CC6ca77D5bF97036e6d7aA3678c5B424869d20`                     |

🔎 **Explorer:** Awakening Testnet – `https://awakening.bdagscan.com`  
(Each contract above is verifiable on-chain)


## 🧠 Functional Identity Architecture (Wave 2)

QSI is now operational across 3 core layers:

### ✅ 1. Registry → Identity Mapping  
- Assigns ownership  
- Maps user wallet → QSI identity contract  

### ✅ 2. Core Identity Layer (QSICore)  
- Entry point for user identity  
- Connects to all modules  
- Handles validation and role permissions  

### ✅ 3. Evolution Engine (AI-Ready)  
- Future oracle / AI integration  
- Human progress scoring logic  
- Adaptive reputation engine (long-term)

This modular design ensures:

- ✔️ Low gas usage  
- ✔️ High scalability  
- ✔️ Replaceable modules  
- ✔️ Independent upgrades  

### 🚀 Wave 2 Progress Summary

During Wave 2, the core Quantum-Sync Identity architecture was successfully deployed to the BlockDAG Awakening Testnet.  
Each module operates independently and can evolve the user identity dynamically using real-world progress.  

The system has moved from **documentation (Wave 1)** → to a **live modular architecture (Wave 2)** and is now ready for MVP integration in Wave 3.

---

📌 Wave 3 Progress (Live Interaction Achieved)

Quantum-Sync Identity is now LIVE and interactive on the BlockDAG Awakening Testnet.

The dApp successfully:

Connects to a Web3 wallet using ethers.js

Detects the current user account and network

Reads the user’s identity state on-chain

Displays the correct identity contract address when registered

Updates UI state dynamically based on registry mapping

🧪 Evidence of Successful Interaction

Example UI output:

Connected: 0xABCD... | chainId: 1043

Your Identity Address:
0x691B3FAc466bBBD0625e343D8d191F6530D2C4c3

Identity registered in block 3898734

📸 Live Testnet UI Screenshot  
(Shows connected wallet & identity contract)
![QSI Wave 3 Screenshot](docs/wave3-UI-screenshot.png)


This proves full connectivity:

Frontend → Wallet → BlockDAG RPC → Smart Contract → Back to UI

The foundation is now working, enabling the next phase: identity creation and evolution.

## 📌 Wave 3 — MVP & First Interaction (Ongoing Work)

Wave 3 will focus on turning the deployed contracts into a **usable MVP** that a real user can interact with.

Planned goals for Wave 3:

### 🎯 1. Basic QSI dApp (Web or Minimal UI)
- Connect via MetaMask / compatible wallet to **BlockDAG Awakening Testnet**
- Detect if the user already has a QSI identity
- Simple interface to:
  - Register a new identity (if none exists)
  - View linked modules (Achievement, Skill, Behavior, Integrity)
  - Display core identity info (wallet + identity address)

### 🎯 2. Read & Display On-Chain Data
- Read user identity from `QSIRegistry` / `QSICore`
- Display module-related data per identity (e.g., achievement count, basic scores)
- Show transaction status (pending, confirmed) for identity-related actions

### 🎯 3. First Interaction Flows
Example MVP user journeys:

- **“Register My Identity”**  
  User clicks a button → transaction sent → registry/core update → identity created.

- **“View My Identity Profile”**  
  User connects wallet → dApp fetches identity & basic module values → displays them.

These flows do not need to be feature-complete, but must prove that:

- The front-end can talk to deployed contracts  
- The protocol can be used by a real end user  
- Identity is more than theory — it is **usable**

### 🎯 4. Developer Experience & Docs

For Wave 3, the repo will also include:

- A short **MVP setup guide** (how to run the dApp against Awakening Testnet)  
- Example calls / scripts to:
  - read identity data
  - simulate module updates (where appropriate)
- Screenshots / GIFs of the MVP in action

> Wave 3 is the **MVP bridge** between protocol design and real user interaction.  
> It proves that Quantum-Sync Identity can be used in practice, not just in theory.


## 👤 Author & Maintainer
**Mustapha Ismail**  
Email:  
- **mustaphaismail0107@gmail.com**  
- **youngstarboy38@gmail.com**


## © Copyright Notice
© 2025 Mustapha Ismail.
All rights reserved.
Unauthorized copying, modification, or redistribution of this work is prohibited without explicit permission.


## 📜 License (BUSL-1.1)

This project is licensed under the **Business Source License 1.1 (BUSL-1.1)**.

MY LICENCE FILE: "LICENCE".

Business Source License 1.1 (BUSL-1.1)
The licensor of this project is Mustapha Ismail.
Usage is allowed under BUSL-1.1 terms.
Production use requires a production license.

## 🤝 Mentorship & Support
This project is being built under full mentorship, with guidance across:

- Wave 1 (Ideation & Scaffolds)  
- Wave 2 (Architecture & Early Demo)  
- Wave 3 (MVP + Feedback)  
- Wave 4 (Refined MVP)  
- Wave 5 (Polishing + Documentation + Pitch Video)  
- Wave 6 (Final Demo & Wrap-up)

## 🚀 Vision
QSI aims to become the **global standard for AI-enhanced digital identity**, enabling trust, reputation, personalization, and evolution across all digital ecosystems.