# EduPay Pinas
Instant credential verification and conditional XLM payouts for Filipino graduates and contract educators.

## Deployed Smart Contract (Testnet)
- **Contract ID**: `CDEURRTEX3QUXONWEOLUYA5ICKTZAROQMHMXONFK5QZ5NP6R7NOGEISU`
- **Explorers**: [Stellar Lab](https://lab.stellar.org/r/testnet/contract/CDEURRTEX3QUXONWEOLUYA5ICKTZAROQMHMXONFK5QZ5NP6R7NOGEISU) | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CDEURRTEX3QUXONWEOLUYA5ICKTZAROQMHMXONFK5QZ5NP6R7NOGEISU)

## Live Demo
- **Frontend**: [EduPay Pinas](https://edupaynas2026.vercel.app)

## Project Overview

### 🚩 Problem
Filipino graduates and contract educators often face significant delays in starting work and receiving payments due to manual, paper-based credential verification. This leads to lost wages and administrative bottlenecks.

### 💡 Solution
**EduPay Pinas** leverages the Stellar network and Soroban smart contracts to provide a decentralized, instant credential verification system. By anchoring educational milestones on-chain, we enable trustless verification and automated, conditional XLM payouts.

### ⚙️ How it Works
1. **Register**: Schools or learners upload a cryptographic hash of their credential to the Soroban smart contract.
2. **Verify**: Employers or institutions verify the authenticity of the credential instantly by checking the on-chain registry.
3. **Payout**: Upon successful verification, the system can automatically trigger XLM payouts or issue school-scoped credential assets directly to the learner's wallet.

## Timeline (MVP)
- Day 1: Contract and credential registry (register, verify, payout emitter).  
- Day 2: Web UI + school anchor mock (issue, verify, XLM transfer).  
- Day 3: Anchor test (PHP wallet bridge) and demo recording.

## Stellar Features Used
- Soroban smart contracts (credential registry, gating)  
- Custom tokens (school-issued credential asset)  
- Trustlines (opt-in credential ownership)  
- XLM transfers (conditional payouts)

## Project Structure
- `/contracts`: Soroban smart contracts (Rust).
- `/src`: Frontend React source code.
- `index.html`: Main entry point.

## Prerequisites
- Rust toolchain (1.70+)  
- Soroban CLI 22.0.0+
- Node.js (v18+)

## Build & Run

### 1. Smart Contract
```bash
cd contracts/edupay-pinas
soroban contract build
```

### 2. Frontend
```bash
npm install
npm run dev
```
The UI will be available at `http://localhost:5173`.

## Features
- **Instant Registration**: Hash-based credential registration on Soroban.
- **On-Chain Verification**: Immutable verification status checked in real-time.
- **XLM Payouts**: Conditional payments triggered upon successful verification.
- **Stellar Integration**: Minimal fees (<$0.01) and fast settlement (~5s).