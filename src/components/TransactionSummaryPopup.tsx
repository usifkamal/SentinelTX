import React from 'react';
import TransactionRiskBadge from './TransactionRiskBadge';

export type TransactionSummaryPopupProps = {
  tx: {
    to: string;
    value: string;
    data: string;
  };
  decoded: {
    type: string;
    functionSignature?: string;
    params?: Record<string, any>;
    description: string;
  };
  network: {
    name: string;
    chainId: number;
    icon?: string;
  };
  risk: {
    score: number;
    explanation: string[];
  };
  gas: {
    gwei: number;
    eth: number;
    usd: number;
  };
  onCancel: () => void;
  onProceed: () => void;
};

const TransactionSummaryPopup: React.FC<TransactionSummaryPopupProps> = ({ tx, decoded, network, risk, gas, onCancel, onProceed }) => {
  return (
    <div className="p-4 w-80 space-y-4">
      <h2 className="text-lg font-bold mb-2 flex items-center">
        {network.icon && <span className="mr-2 text-xl">{network.icon}</span>}
        Transaction Summary
      </h2>
      {/* Network Info */}
      <div className="text-xs text-gray-600 mb-2">
        Network: <span className="font-semibold">{network.name}</span> (Chain ID: {network.chainId})
      </div>
      {/* Decoded Tx Info */}
      <div className="bg-gray-50 rounded p-3 text-sm">
        <div className="mb-1 font-medium">{decoded.description}</div>
        {decoded.functionSignature && (
          <div className="text-xs text-gray-500">Function: {decoded.functionSignature}</div>
        )}
        {decoded.params && (
          <div className="text-xs text-gray-500">Params: {JSON.stringify(decoded.params)}</div>
        )}
        <div className="text-xs text-gray-500 mt-1">To: {tx.to}</div>
        <div className="text-xs text-gray-500">Value: {tx.value} wei</div>
      </div>
      {/* Sentinel Score */}
      <TransactionRiskBadge score={risk.score} explanation={risk.explanation} />
      {/* Gas Fees */}
      <div className="bg-blue-50 rounded p-3 text-sm flex flex-col space-y-1">
        <div className="font-medium">Estimated Gas Fee</div>
        <div className="flex justify-between text-xs">
          <span>Gas Price:</span>
          <span>{gas.gwei} Gwei</span>
        </div>
        <div className="flex justify-between text-xs">
          <span>Cost:</span>
          <span>{gas.eth} ETH (${gas.usd})</span>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-2 mt-2">
        <button
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
          onClick={onProceed}
        >
          Proceed to Wallet
        </button>
      </div>
    </div>
  );
};

export default TransactionSummaryPopup; 