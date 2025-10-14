import React, { useState, useEffect } from 'react';

// Declare chrome for TypeScript
declare var chrome: any;

type WalletInfo = {
  name: string;
  address: string;
  type: 'injected';
};

type InjectedWalletInfo = {
  type: string;
  available: boolean;
  isMetaMask: boolean;
  isCoinbaseWallet: boolean;
};

const App: React.FC = () => {
  const [wallet, setWallet] = useState<WalletInfo | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [injectedWallet, setInjectedWallet] = useState<InjectedWalletInfo | null>(null);
  const [debug, setDebug] = useState<string>('');
  const [currentUrl, setCurrentUrl] = useState<string>('');
  const [detecting, setDetecting] = useState(false);

  // Check for injected wallets on component mount
  useEffect(() => {
    checkInjectedWallets();
  }, []);

  // Inject content script if needed
  const injectContentScript = async (tabId: number) => {
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['content.js']
      });
      setDebug('Content script injected successfully');
      return true;
    } catch (err) {
      console.error('Failed to inject content script:', err);
      setDebug(`Failed to inject content script: ${err}`);
      return false;
    }
  };

  // Check for injected wallets
  const checkInjectedWallets = async () => {
    try {
      setDetecting(true);
      setDebug('Checking for injected wallets...');
      
      // Send message to content script to detect wallet
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      console.log('Found tabs:', tabs);
      
      if (tabs[0]) {
        setCurrentUrl(tabs[0].url || '');
        setDebug(`Found tab: ${tabs[0].url}`);
        
        // Allow all URLs including chrome-extension:// for testing
        // if (!tabs[0].url || tabs[0].url.startsWith('chrome://') || tabs[0].url.startsWith('chrome-extension://')) {
        //   setDebug('Not on a web page. Please visit a website (like https://example.com)');
        //   return;
        // }
        
        // Try to send message to content script
        chrome.tabs.sendMessage(tabs[0].id, { type: 'DETECT_WALLET' }, (response: any) => {
          console.log('Popup received response:', response);
          setDetecting(false);
          
          // Check for runtime error
          if (chrome.runtime.lastError) {
            console.error('Runtime error:', chrome.runtime.lastError);
            setDebug(`Content script not available: ${chrome.runtime.lastError.message}`);
            
            // Try to inject content script
            setDebug('Attempting to inject content script...');
            injectContentScript(tabs[0].id).then((success) => {
              if (success) {
                // Wait a moment and try again
                setTimeout(() => {
                  setDebug('Retrying wallet detection...');
                  chrome.tabs.sendMessage(tabs[0].id, { type: 'DETECT_WALLET' }, (retryResponse: any) => {
                    if (chrome.runtime.lastError) {
                      setDebug(`Still no content script: ${chrome.runtime.lastError.message}`);
                    } else if (retryResponse && retryResponse.wallet) {
                      handleWalletResponse(retryResponse, tabs[0].id);
                    }
                  });
                }, 1000);
              }
            });
            return;
          }
          
          if (response && response.wallet) {
            handleWalletResponse(response, tabs[0].id);
          } else {
            setDebug('No response or no wallet detected');
          }
        });
      } else {
        setDetecting(false);
        setDebug('No active tab found');
      }
    } catch (err) {
      setDetecting(false);
      console.error('Error checking injected wallets:', err);
      setDebug(`Error: ${err}`);
    }
  };

  // Handle wallet response
  const handleWalletResponse = (response: any, tabId: number) => {
    setInjectedWallet(response.wallet);
    setDebug(`Wallet detected: ${response.wallet.type} (available: ${response.wallet.available})`);
    
    // If wallet is available, try to get accounts
    if (response.wallet.available) {
      chrome.tabs.sendMessage(tabId, { type: 'GET_ACCOUNTS' }, (accountResponse: any) => {
        console.log('Account response:', accountResponse);
        
        if (chrome.runtime.lastError) {
          console.error('Runtime error getting accounts:', chrome.runtime.lastError);
          setDebug(`Error getting accounts: ${chrome.runtime.lastError.message}`);
          return;
        }
        
        setDebug(`Account response: ${JSON.stringify(accountResponse)}`);
        
        if (accountResponse && accountResponse.accounts && accountResponse.accounts.length > 0) {
          setWallet({
            name: response.wallet.type,
            address: accountResponse.accounts[0],
            type: 'injected'
          });
          setDebug(`Connected to: ${accountResponse.accounts[0]}`);
        }
      });
    }
  };

  // Connect to injected wallet
  const connectInjectedWallet = async () => {
    setConnecting(true);
    setError(null);
    setDebug('Connecting to injected wallet...');
    
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { type: 'REQUEST_ACCOUNTS' }, (response: any) => {
          console.log('Connect response:', response);
          
          if (chrome.runtime.lastError) {
            console.error('Runtime error connecting:', chrome.runtime.lastError);
            setError(`Connection failed: ${chrome.runtime.lastError.message}`);
            setDebug(`Connection error: ${chrome.runtime.lastError.message}`);
            setConnecting(false);
            return;
          }
          
          setDebug(`Connect response: ${JSON.stringify(response)}`);
          
          if (response && response.accounts && response.accounts.length > 0) {
            setWallet({
              name: injectedWallet?.type || 'Injected Wallet',
              address: response.accounts[0],
              type: 'injected'
            });
            setDebug(`Connected to: ${response.accounts[0]}`);
          } else {
            setError('No accounts found or user rejected connection');
            setDebug('Connection failed: No accounts or user rejected');
          }
          setConnecting(false);
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection failed');
      setDebug(`Connection error: ${err}`);
      setConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWallet(null);
    setError(null);
    setDebug('Wallet disconnected');
  };

  return (
    <div className="p-4 w-72 bg-white">
      <h1 className="text-xl font-bold mb-4 text-black">Hello from SentinelTX</h1>
      
      {/* Debug information */}
      <div className="bg-gray-100 border border-gray-300 text-gray-700 px-3 py-2 rounded mb-4 text-xs">
        <div className="font-semibold mb-1">Debug Info:</div>
        <div className="break-all">{debug}</div>
        {currentUrl && (
          <div className="mt-1 text-xs text-gray-500">
            Current URL: {currentUrl}
          </div>
        )}
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-2 rounded mb-4">
          Error: {error}
        </div>
      )}
      
      {wallet ? (
        <div className="space-y-4">
          <div className="space-y-2">
            <div>
              <span className="font-semibold">Connected:</span> {wallet.name}
            </div>
            <div className="break-all text-sm">{wallet.address}</div>
            <div className="text-xs text-gray-500">
              Type: Injected Wallet
            </div>
            <button
              className="mt-2 bg-red-500 text-white px-4 py-2 rounded w-full"
              onClick={disconnectWallet}
            >
              Disconnect
            </button>
          </div>
          
          <div className="bg-green-100 border border-green-400 text-green-800 px-4 py-2 rounded">
            ✅ Injected wallet detection working!
          </div>
          
          <div className="bg-blue-100 border border-blue-400 text-blue-800 px-4 py-2 rounded">
            📊 Gas Price: 25 Gwei
          </div>
          
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-2 rounded">
            ⚠️ Risk Score: 75/100
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Injected Wallet Section */}
          {injectedWallet && injectedWallet.available && (
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700">
                Detected: {injectedWallet.type}
              </div>
              <button
                className="w-full bg-orange-500 text-white px-4 py-2 rounded"
                onClick={connectInjectedWallet}
                disabled={connecting}
              >
                {connecting ? "Connecting..." : `Connect ${injectedWallet.type}`}
              </button>
            </div>
          )}
          
          {!injectedWallet && (
            <div className="text-xs text-gray-500 text-center space-y-2">
              <div>No injected wallets detected.</div>
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded text-xs"
                onClick={checkInjectedWallets}
                disabled={detecting}
              >
                {detecting ? "🔍 Detecting..." : "🔄 Refresh Detection"}
              </button>
              <div className="bg-blue-50 border border-blue-200 rounded p-2">
                <div className="font-semibold text-blue-800 mb-1">To test:</div>
                <div className="text-blue-700 text-xs">
                  1. Visit a website (like https://example.com)<br/>
                  2. Make sure MetaMask is installed<br/>
                  3. Click the extension icon again<br/>
                  4. Check browser console for 🚀 messages<br/>
                  5. Make sure MetaMask is unlocked<br/>
                  6. Try clicking "Refresh Detection" above
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
