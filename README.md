# EduPay Pinas
Instant credential verification and conditional XLM payouts for Filipino graduates and contract educators.

## Problem
A graduate in Quezon City cannot instantly prove eligibility for remote teaching, incurring late-start penalties and lost wages while waiting for manual checks.

## Solution
Learner uploads a license hash; EduPay Pinas mints a school-scoped credential asset on Stellar and opens a trustline. Employers trigger XLM payouts the moment on-chain verification passes—settling in seconds for < $0.01.

## Timeline (MVP)
- Day 1: Contract and credential registry (register, verify, payout emitter).  
- Day 2: Web UI + school anchor mock (issue, verify, XLM transfer).  
- Day 3: Anchor test (PHP wallet bridge) and demo recording.

## Stellar Features Used
- Soroban smart contracts (credential registry, gating)  
- Custom tokens (school-issued credential asset)  
- Trustlines (opt-in credential ownership)  
- XLM transfers (conditional payouts)

## Prerequisites
- Rust toolchain (1.70+)  
- Soroban CLI 22.0.0+

## Build
```bash
soroban contract build