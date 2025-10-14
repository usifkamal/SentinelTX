import { ethers } from "ethers";
import blacklist from './blacklist.json';

// Etherscan API key (from Vite environment variable)
const ETHERSCAN_API_KEY = import.meta.env.VITE_ETHERSCAN_API_KEY;

export type RiskResult = {
  score: number; // 1 (high risk) to 100 (low risk)
  explanation: string[];
};

export async function checkTransactionRisk(tx: {
  to: string;
  value: string;
  data: string;
}): Promise<RiskResult> {
  let score = 100;
  const explanation: string[] = [];

  // 1. Check blacklist (case-insensitive)
  const toLower = tx.to.toLowerCase();
  if (blacklist.map(addr => addr.toLowerCase()).includes(toLower)) {
    score -= 70;
    explanation.push("Recipient address is blacklisted.");
  }

  // 2. Check contract verification on Etherscan
  let isVerified = false;
  try {
    const resp = await fetch(
      `https://api.etherscan.io/api?module=contract&action=getsourcecode&address=${tx.to}&apikey=${ETHERSCAN_API_KEY}`
    );
    const data = await resp.json();
    if (data.result && data.result[0] && data.result[0].ABI !== "Contract source code not verified") {
      isVerified = true;
    }
  } catch (e) {
    explanation.push("Could not check contract verification status.");
  }
  if (!isVerified) {
    score -= 20;
    explanation.push("Recipient contract is not verified on Etherscan.");
  }

  // 3. Flag common scam patterns
  const scamFunctions = [
    "function approve(address spender, uint256 value)",
    "function mint(address to, uint256 amount)",
    "function transfer(address to, uint256 value)",
    "function setApprovalForAll(address operator, bool approved)",
    "function transferFrom(address from, address to, uint256 value)",
    "function permit(address owner, address spender, uint256 value, uint256 deadline, uint8 v, bytes32 r, bytes32 s)",
    "function sweepFunds(address to, uint256 amount)",
    "function selfdestruct(address payable recipient)"
  ];
  try {
    const iface = new ethers.Interface(scamFunctions);
    const parsed = iface.parseTransaction({ data: tx.data, value: tx.value });
    if (parsed) {
      if (parsed.name === "approve") {
        // Check for max allowance
        const maxAllowance = ethers.MaxUint256.toString();
        if (parsed.args[1].toString() === maxAllowance) {
          score -= 30;
          explanation.push("Approve with max allowance detected (potential scam risk).");
        }
      }
      if (parsed.name === "mint") {
        score -= 40;
        explanation.push("Mint function detected (potential scam risk).");
      }
      if (parsed.name === "setApprovalForAll" && parsed.args[1] === true) {
        score -= 30;
        explanation.push("setApprovalForAll(true) detected (potential scam risk).");
      }
      if (parsed.name === "transferFrom") {
        score -= 20;
        explanation.push("transferFrom detected (potential scam risk).");
      }
      if (parsed.name === "permit") {
        score -= 20;
        explanation.push("permit detected (potential scam risk).");
      }
      if (parsed.name === "sweepFunds") {
        score -= 50;
        explanation.push("sweepFunds detected (potential scam risk).");
      }
      if (parsed.name === "selfdestruct") {
        score -= 50;
        explanation.push("Self-destruct detected (potential scam risk).");
      }
    }
  } catch (e) {
    // Not a known function, ignore
  }

  // Clamp score between 1 and 100
  score = Math.max(1, Math.min(100, score));

  if (score === 100) {
    explanation.push("No obvious risks detected.");
  }

  return { score, explanation };
} 