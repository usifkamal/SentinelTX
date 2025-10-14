import { ethers } from "ethers";

// ERC20 ABI fragment for transfer and approve
const ERC20_ABI = [
  "function transfer(address to, uint256 value)",
  "function approve(address spender, uint256 value)"
];

const ERC20_IFACE = new ethers.Interface(ERC20_ABI);

export type TxDescription = {
  type: "transfer" | "approve" | "contract call" | "unknown";
  functionSignature?: string;
  params?: Record<string, any>;
  description: string;
};

export function decodeTx({ value, data }: { to: string; value: string; data: string }): TxDescription {
  // Try ERC20 first
  try {
    const parsed = ERC20_IFACE.parseTransaction({ data, value });
    if (parsed && parsed.name === "transfer") {
      return {
        type: "transfer",
        functionSignature: parsed.signature,
        params: {
          to: parsed.args[0],
          value: ethers.formatUnits(parsed.args[1], 18)
        },
        description: `Send ${ethers.formatUnits(parsed.args[1], 18)} tokens to ${parsed.args[0]}`
      };
    }
    if (parsed && parsed.name === "approve") {
      return {
        type: "approve",
        functionSignature: parsed.signature,
        params: {
          spender: parsed.args[0],
          value: ethers.formatUnits(parsed.args[1], 18)
        },
        description: `Approve ${parsed.args[0]} to spend ${ethers.formatUnits(parsed.args[1], 18)} tokens`
      };
    }
  } catch (e) {
    // Not an ERC20 transfer/approve
  }

  // Try to decode as a generic contract call
  try {
    const iface = new ethers.Interface(["function *"]); // Wildcard ABI
    const parsed = iface.parseTransaction({ data, value });
    if (parsed) {
      return {
        type: "contract call",
        functionSignature: parsed.signature,
        params: parsed.args,
        description: `Contract call: ${parsed.signature}`
      };
    }
  } catch (e) {
    // Not decodable
  }

  // Fallback
  return {
    type: "unknown",
    description: "Unknown or non-standard transaction"
  };
} 