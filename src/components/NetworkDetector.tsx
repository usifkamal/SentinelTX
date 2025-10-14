import React, { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import { detectNetwork, getNetworkWarning, isEthereumNetwork } from '../utils/networkDetector';
import type { NetworkInfo } from '../utils/networkDetector';

type NetworkDetectorProps = {
  provider?: ethers.Provider;
};

const NetworkDetector: React.FC<NetworkDetectorProps> = ({ provider }) => {
  const [networkInfo, setNetworkInfo] = useState<NetworkInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!provider) {
      setNetworkInfo(null);
      return;
    }

    const detectCurrentNetwork = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const network = await detectNetwork(provider);
        setNetworkInfo(network);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to detect network');
      } finally {
        setLoading(false);
      }
    };

    detectCurrentNetwork();
  }, [provider]);

  if (!provider) {
    return (
      <div className="p-4">
        <div className="text-gray-500 text-sm">No wallet connected</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="text-red-500 text-sm">{error}</div>
      </div>
    );
  }

  if (!networkInfo) {
    return (
      <div className="p-4">
        <div className="text-gray-500 text-sm">Network information not available</div>
      </div>
    );
  }

  const warning = getNetworkWarning(networkInfo);
  const isEthereum = isEthereumNetwork(networkInfo);

  return (
    <div className="p-4 space-y-3">
      <h3 className="text-sm font-medium text-gray-700">Network Information</h3>
      
      {/* Network Display */}
      <div className="flex items-center space-x-2">
        {networkInfo.icon && (
          <span className="text-lg">{networkInfo.icon}</span>
        )}
        <div className="flex-1">
          <div className="font-medium text-sm">{networkInfo.name}</div>
          <div className="text-xs text-gray-500">Chain ID: {networkInfo.chainId}</div>
        </div>
        <div className={`px-2 py-1 rounded text-xs ${
          isEthereum 
            ? 'bg-green-100 text-green-800' 
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {isEthereum ? 'Ethereum' : 'L2/Alt Chain'}
        </div>
      </div>

      {/* Warning Message */}
      {warning && (
        <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
          <div className="flex items-start space-x-2">
            <span className="text-yellow-600">⚠️</span>
            <div className="text-xs text-yellow-800">{warning}</div>
          </div>
        </div>
      )}

      {/* Network Status */}
      <div className="text-xs text-gray-500">
        {isEthereum 
          ? "✅ Compatible with Ethereum contracts"
          : "⚠️ May have compatibility issues with some Ethereum contracts"
        }
      </div>
    </div>
  );
};

export default NetworkDetector; 