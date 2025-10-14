import React, { useEffect, useState } from 'react';

type GasPrices = {
  low: number;
  average: number;
  high: number;
};

type GasTrackerData = {
  gasPrices: GasPrices | null;
  ethPrice: number | null;
  loading: boolean;
  error: string | null;
};

const GasPriceTracker: React.FC = () => {
  const [data, setData] = useState<GasTrackerData>({
    gasPrices: null,
    ethPrice: null,
    loading: true,
    error: null
  });

  // Fetch gas prices from ETH Gas Station
  const fetchGasPrices = async (): Promise<GasPrices> => {
    const response = await fetch('https://ethgasstation.info/api/ethgasAPI.json');
    const gasData = await response.json();
    
    return {
      low: gasData.safeLow / 10, // Convert from gwei to gwei (already in gwei)
      average: gasData.average / 10,
      high: gasData.fast / 10
    };
  };

  // Fetch ETH/USD price from CoinGecko
  const fetchEthPrice = async (): Promise<number> => {
    const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd');
    const priceData = await response.json();
    return priceData.ethereum.usd;
  };

  // Calculate transaction cost
  const calculateTxCost = (gasPrice: number, gasLimit: number = 21000): number => {
    return (gasPrice * gasLimit) / 1e9; // Convert from gwei to ETH
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setData(prev => ({ ...prev, loading: true, error: null }));
        
        const [gasPrices, ethPrice] = await Promise.all([
          fetchGasPrices(),
          fetchEthPrice()
        ]);

        setData({
          gasPrices,
          ethPrice,
          loading: false,
          error: null
        });
      } catch (error) {
        setData(prev => ({
          ...prev,
          loading: false,
          error: 'Failed to fetch gas prices or ETH price'
        }));
      }
    };

    fetchData();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (data.loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (data.error) {
    return (
      <div className="p-4">
        <div className="text-red-500 text-sm">{data.error}</div>
      </div>
    );
  }

  if (!data.gasPrices || !data.ethPrice) {
    return (
      <div className="p-4">
        <div className="text-gray-500 text-sm">No data available</div>
      </div>
    );
  }

  const gasLimit = 21000; // Standard ETH transfer
  const lowCost = calculateTxCost(data.gasPrices.low, gasLimit);
  const avgCost = calculateTxCost(data.gasPrices.average, gasLimit);
  const highCost = calculateTxCost(data.gasPrices.high, gasLimit);

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold">Gas Price Tracker</h2>
      
      {/* Gas Prices */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">Current Gas Prices (Gwei)</h3>
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="bg-green-100 p-2 rounded">
            <div className="font-medium text-green-800">Low</div>
            <div className="text-green-600">{data.gasPrices.low}</div>
          </div>
          <div className="bg-yellow-100 p-2 rounded">
            <div className="font-medium text-yellow-800">Average</div>
            <div className="text-yellow-600">{data.gasPrices.average}</div>
          </div>
          <div className="bg-red-100 p-2 rounded">
            <div className="font-medium text-red-800">High</div>
            <div className="text-red-600">{data.gasPrices.high}</div>
          </div>
        </div>
      </div>

      {/* ETH Price */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">ETH Price</h3>
        <div className="text-lg font-semibold">${data.ethPrice.toFixed(2)}</div>
      </div>

      {/* Transaction Costs */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">Estimated Transaction Cost (Standard Transfer)</h3>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-green-700">Low Priority:</span>
            <span>{lowCost.toFixed(6)} ETH (${(lowCost * data.ethPrice).toFixed(2)})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-yellow-700">Average Priority:</span>
            <span>{avgCost.toFixed(6)} ETH (${(avgCost * data.ethPrice).toFixed(2)})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-red-700">High Priority:</span>
            <span>{highCost.toFixed(6)} ETH (${(highCost * data.ethPrice).toFixed(2)})</span>
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="text-xs text-gray-500">
        Last updated: {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
};

export default GasPriceTracker; 