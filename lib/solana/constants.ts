import { PublicKey } from "@solana/web3.js";

// Token Program IDs
export const TOKEN_PROGRAM_ID = new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
export const TOKEN_2022_PROGRAM_ID = new PublicKey("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb");

// Fee configuration — Sal's Supa multisig (rotated after va1TB... drain on 5 Aug 2026)
export const FEE_RECIPIENT = new PublicKey(
  process.env.NEXT_PUBLIC_FEE_RECIPIENT || "Deqi6CBfo2FR2XVZXxSwmcjELy1JdbAXWDNFPzDAbtxW"
);
export const FEE_PERCENT = Number(process.env.NEXT_PUBLIC_FEE_PERCENT) || 1;

// Solana transaction fee (5000 lamports per signature, typically 1 signature)
export const TX_FEE_LAMPORTS = 5000;

// Rent per token account (approximate)
export const RENT_PER_ACCOUNT = 0.00203928; // SOL

// Transaction limits
// Close instruction: ~38 bytes per account (32 pubkey + 6 instruction overhead)
// Max tx size: 1232 bytes, header ~250 bytes = ~980 bytes for instructions
// 980 / 38 ≈ 25 accounts max by size
// CU per close: ~3,000-5,000 CU (very lightweight instruction)
export const MAX_ACCOUNTS_PER_TX = 20; // Safe limit accounting for fee transfer
export const MAX_CU_PER_TX = 1_400_000;
export const CU_PER_CLOSE = 5_000; // Approximate CU per close account instruction

// Calculate max batch size based on CU limit
export function getMaxBatchSize(): number {
  const maxByComputeUnits = Math.floor(MAX_CU_PER_TX / CU_PER_CLOSE);
  return Math.min(maxByComputeUnits, MAX_ACCOUNTS_PER_TX);
}

// Jupiter API configuration
export const JUPITER_API_KEY = process.env.NEXT_PUBLIC_JUPITER_API_KEY || "64a543a0-30cf-440e-a9e4-7463a8523e7f";
export const JUPITER_API_URL = "https://api.jup.ag/tokens/v2";

// Dust threshold - only tokens worth less than this can be burned
export const DUST_THRESHOLD_USD = 0.10;

// Burn uses more CU than close (burn + close instructions)
export const CU_PER_BURN = 15_000;
export const MAX_ACCOUNTS_PER_BURN_TX = 10; // Conservative limit for burn+close
