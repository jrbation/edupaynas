/**
 * Stellar / Soroban mock utilities for the EduPay Pinas frontend demo.
 * In production, these would call the real Soroban RPC via @stellar/stellar-sdk.
 */

/**
 * Simulate an async network delay.
 * @param {number} ms - milliseconds to wait
 */
export function simulateDelay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Generate a deterministic-looking 32-byte hex credential ID from input strings.
 * Uses a simple djb2-inspired hash for demo purposes.
 */
export function generateCredentialId(name, school, degree) {
  const raw = `${name}|${school}|${degree}|${Date.now()}`
  let hash = 5381
  for (let i = 0; i < raw.length; i++) {
    hash = ((hash << 5) + hash) + raw.charCodeAt(i)
    hash = hash & 0xFFFFFFFF
  }
  // Expand to 32 hex chars with extra entropy
  const base = Math.abs(hash).toString(16).padStart(8, '0')
  const extra = Array.from({ length: 6 }, () =>
    Math.floor(Math.random() * 0xFFFFFFFF).toString(16).padStart(8, '0')
  ).join('')
  return (base + extra).slice(0, 64)
}

/**
 * Generate a random Stellar-style G... address for demo.
 */
export function generateAddress() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  let addr = 'G'
  for (let i = 0; i < 55; i++) {
    addr += chars[Math.floor(Math.random() * chars.length)]
  }
  return addr
}

/**
 * Truncate a long hash/address for display.
 */
export function truncate(str, front = 8, back = 8) {
  if (!str || str.length <= front + back + 3) return str
  return `${str.slice(0, front)}...${str.slice(-back)}`
}

/**
 * Format XLM amount with comma separators.
 */
export function formatXLM(amount) {
  return `${Number(amount).toLocaleString('en-PH', { maximumFractionDigits: 2 })} XLM`
}

/**
 * Convert XLM to approximate PHP (demo rate).
 */
export function xlmToPHP(xlm, rate = 8.5) {
  return `₱${(Number(xlm) * rate).toFixed(2)}`
}

/**
 * Mock Soroban contract ABI for display purposes.
 */
export const CONTRACT_ABI = {
  contractId: 'CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABSC4',
  network: 'Stellar Testnet',
  functions: [
    { name: 'register_credential', args: ['id: BytesN<32>', 'owner: Address', 'school_asset: Address'] },
    { name: 'verify_credential',   args: ['id: BytesN<32>', 'verifier: Address'], returns: 'bool' },
    { name: 'reward_student',      args: ['id: BytesN<32>', 'student: Address', 'amount: i128'] },
    { name: 'release_payment',     args: ['id: BytesN<32>', 'student: Address', 'amount: i128'] },
    { name: 'is_verified',         args: ['id: BytesN<32>'], returns: 'bool' },
    { name: 'owner_of',            args: ['id: BytesN<32>'], returns: 'Address' },
  ],
}
