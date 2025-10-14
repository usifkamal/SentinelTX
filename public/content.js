// Content script to detect injected Ethereum wallets
(function() {
  'use strict';

  console.log('🚀 SentinelTX content script loaded on:', window.location.href);

  // Function to detect wallet type
  function detectWallet() {
    console.log('🔍 Checking for window.ethereum...');
    console.log('window.ethereum exists:', typeof window.ethereum !== 'undefined');
    console.log('window.ethereum value:', window.ethereum);
    
    if (typeof window.ethereum !== 'undefined') {
      const ethereum = window.ethereum;
      console.log('📦 ethereum object:', ethereum);
      console.log('🦊 isMetaMask:', ethereum.isMetaMask);
      console.log('💰 isCoinbaseWallet:', ethereum.isCoinbaseWallet);
      console.log('🔑 ethereum properties:', Object.keys(ethereum));
      
      // Check for MetaMask
      if (ethereum.isMetaMask) {
        console.log('✅ MetaMask detected');
        return {
          type: 'MetaMask',
          available: true,
          isMetaMask: true,
          isCoinbaseWallet: false
        };
      }
      
      // Check for Coinbase Wallet
      if (ethereum.isCoinbaseWallet) {
        console.log('✅ Coinbase Wallet detected');
        return {
          type: 'Coinbase Wallet',
          available: true,
          isMetaMask: false,
          isCoinbaseWallet: true
        };
      }
      
      // Generic injected wallet
      console.log('✅ Generic injected wallet detected');
      return {
        type: 'Injected Wallet',
        available: true,
        isMetaMask: false,
        isCoinbaseWallet: false
      };
    }
    
    console.log('❌ No ethereum provider found');
    console.log('🔍 Available window properties:', Object.keys(window).filter(key => key.toLowerCase().includes('eth')));
    return {
      type: 'None',
      available: false,
      isMetaMask: false,
      isCoinbaseWallet: false
    };
  }

  // Function to get connected accounts
  async function getConnectedAccounts() {
    if (typeof window.ethereum !== 'undefined') {
      try {
        console.log('📋 Requesting accounts...');
        const accounts = await window.ethereum.request({ 
          method: 'eth_accounts' 
        });
        console.log('📋 Accounts received:', accounts);
        return accounts;
      } catch (error) {
        console.error('❌ Error getting accounts:', error);
        return [];
      }
    }
    return [];
  }

  // Function to request accounts
  async function requestAccounts() {
    if (typeof window.ethereum !== 'undefined') {
      try {
        console.log('🔐 Requesting account access...');
        const accounts = await window.ethereum.request({ 
          method: 'eth_requestAccounts' 
        });
        console.log('🔐 Account access granted:', accounts);
        return accounts;
      } catch (error) {
        console.error('❌ Error requesting accounts:', error);
        return [];
      }
    }
    return [];
  }

  // Function to detect wallet with retry
  function detectWalletWithRetry(maxRetries = 5, delay = 1000) {
    return new Promise((resolve) => {
      let attempts = 0;
      
      const tryDetect = () => {
        attempts++;
        console.log(`🔄 Attempt ${attempts}/${maxRetries} to detect wallet...`);
        
        const walletInfo = detectWallet();
        
        if (walletInfo.available || attempts >= maxRetries) {
          console.log(`✅ Wallet detection complete after ${attempts} attempts:`, walletInfo);
          resolve(walletInfo);
        } else {
          console.log(`⏳ Wallet not found, retrying in ${delay}ms...`);
          setTimeout(tryDetect, delay);
        }
      };
      
      tryDetect();
    });
  }

  // Set up mutation observer to detect when ethereum is added
  let ethereumObserver = null;
  
  function setupEthereumObserver() {
    console.log('👁️ Setting up ethereum observer...');
    
    ethereumObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          // Check if ethereum was added to window
          if (typeof window.ethereum !== 'undefined') {
            console.log('🎉 Ethereum provider detected via observer!');
            ethereumObserver.disconnect();
            
            // Notify any waiting listeners
            if (window.sentinelEthereumReady) {
              window.sentinelEthereumReady();
            }
          }
        }
      });
    });
    
    // Observe the document for changes
    ethereumObserver.observe(document, {
      childList: true,
      subtree: true
    });
  }

  // Initialize observer
  setupEthereumObserver();

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('📨 Content script received message:', message);
    
    if (message.type === 'DETECT_WALLET') {
      // Try immediate detection first
      let walletInfo = detectWallet();
      
      if (!walletInfo.available) {
        console.log('⏳ Wallet not immediately available, trying with retry...');
        // If not available, try with retry
        detectWalletWithRetry().then((retryWalletInfo) => {
          console.log('📤 Sending retry wallet info:', retryWalletInfo);
          sendResponse({ wallet: retryWalletInfo });
        });
        return true; // Keep message channel open for async response
      } else {
        console.log('📤 Sending immediate wallet info:', walletInfo);
        sendResponse({ wallet: walletInfo });
      }
    }
    
    if (message.type === 'GET_ACCOUNTS') {
      getConnectedAccounts().then(accounts => {
        console.log('📤 Sending accounts:', accounts);
        sendResponse({ accounts });
      });
      return true; // Keep message channel open for async response
    }
    
    if (message.type === 'REQUEST_ACCOUNTS') {
      requestAccounts().then(accounts => {
        console.log('📤 Sending requested accounts:', accounts);
        sendResponse({ accounts });
      });
      return true; // Keep message channel open for async response
    }
  });

  // Listen for wallet events and notify popup
  if (typeof window.ethereum !== 'undefined') {
    window.ethereum.on('accountsChanged', (accounts) => {
      console.log('🔄 Accounts changed:', accounts);
      chrome.runtime.sendMessage({
        type: 'WALLET_ACCOUNTS_CHANGED',
        accounts: accounts
      });
    });

    window.ethereum.on('chainChanged', (chainId) => {
      console.log('🔄 Chain changed:', chainId);
      chrome.runtime.sendMessage({
        type: 'WALLET_CHAIN_CHANGED',
        chainId: chainId
      });
    });
  }

  console.log('✅ SentinelTX content script setup complete');
})(); 