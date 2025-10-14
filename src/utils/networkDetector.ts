import { ethers } from "ethers";

export type NetworkInfo = {
  name: string;
  chainId: number;
  isEthereum: boolean;
  icon?: string;
  warning?: string;
};

export const SUPPORTED_NETWORKS: Record<number, NetworkInfo> = {
  1: {
    name: "Ethereum Mainnet",
    chainId: 1,
    isEthereum: true
  },
  5: {
    name: "Goerli Testnet",
    chainId: 5,
    isEthereum: true
  },
  10: {
    name: "Optimism",
    chainId: 10,
    isEthereum: false,
    icon: "🔴",
    warning: "Optimism network detected. Some Ethereum-specific contracts may not work correctly."
  },
  56: {
    name: "Binance Smart Chain",
    chainId: 56,
    isEthereum: false,
    icon: "🟡",
    warning: "BSC network detected. Some Ethereum-specific contracts may not work correctly."
  },
  137: {
    name: "Polygon",
    chainId: 137,
    isEthereum: false,
    icon: "🟣",
    warning: "Polygon network detected. Some Ethereum-specific contracts may not work correctly."
  },
  42161: {
    name: "Arbitrum One",
    chainId: 42161,
    isEthereum: false,
    icon: "🔵",
    warning: "Arbitrum network detected. Some Ethereum-specific contracts may not work correctly."
  },
  11155111: {
    name: "Sepolia Testnet",
    chainId: 11155111,
    isEthereum: true
  }
};

export async function detectNetwork(provider: ethers.Provider): Promise<NetworkInfo> {
  try {
    const network = await provider.getNetwork();
    const chainId = Number(network.chainId);
    
    // Check if it's a known network
    if (SUPPORTED_NETWORKS[chainId]) {
      return SUPPORTED_NETWORKS[chainId];
    }
    
    // Unknown network
    return {
      name: `Unknown Network (${chainId})`,
      chainId,
      isEthereum: false,
      icon: "❓",
      warning: "Unknown network detected. Some features may not work correctly."
    };
  } catch (error) {
    throw new Error(`Failed to detect network: ${error}`);
  }
}

export function getNetworkWarning(networkInfo: NetworkInfo): string | null {
  return networkInfo.warning || null;
}

export function isEthereumNetwork(networkInfo: NetworkInfo): boolean {
  return networkInfo.isEthereum;
} 