import React from 'react';

export type TransactionRiskBadgeProps = {
  score: number;
  explanation: string[];
};

function getBadge(score: number) {
  if (score <= 40) {
    return {
      color: 'bg-red-100 text-red-800',
      emoji: '🛑',
      label: 'High Risk',
    };
  } else if (score <= 70) {
    return {
      color: 'bg-yellow-100 text-yellow-800',
      emoji: '⚠️',
      label: 'Medium Risk',
    };
  } else {
    return {
      color: 'bg-green-100 text-green-800',
      emoji: '✅',
      label: 'Low Risk',
    };
  }
}

const TransactionRiskBadge: React.FC<TransactionRiskBadgeProps> = ({ score, explanation }) => {
  const badge = getBadge(score);
  return (
    <div className={`flex flex-col items-start space-y-1 p-3 rounded border ${badge.color} border-opacity-50`}> 
      <div className="flex items-center space-x-2">
        <span className="text-xl">{badge.emoji}</span>
        <span className="font-semibold text-sm">{badge.label}</span>
        <span className="ml-2 text-xs font-mono">Score: {score}/100</span>
      </div>
      <ul className="list-disc list-inside text-xs mt-1 text-gray-700">
        {explanation.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionRiskBadge; 