# SentinelTX - Ethereum Transaction Security Extension

![SentinelTX Logo](public/icon128.png)

## 🛡️ Project Overview

SentinelTX is a Chrome Extension designed to enhance Ethereum transaction security by providing real-time risk assessment, transaction analysis, and wallet detection capabilities. The extension aims to protect users from malicious transactions, phishing attempts, and common DeFi scams.

## 🎯 Project Goals

The primary objectives of SentinelTX are:

1. **Transaction Risk Assessment** - Analyze Ethereum transactions for potential security risks
2. **Wallet Detection** - Detect and connect to various Ethereum wallets (MetaMask, Coinbase Wallet, WalletConnect)
3. **Network Analysis** - Identify the blockchain network and provide network-specific warnings
4. **Gas Price Monitoring** - Track gas prices and estimate transaction costs
5. **Scam Pattern Detection** - Identify common DeFi scam patterns and suspicious contract interactions
6. **User Education** - Provide clear, plain-English explanations of complex transactions

## 🚀 Features Implemented

### ✅ Core Infrastructure
- **Chrome Extension Manifest V3** - Modern extension architecture
- **React + TypeScript** - Type-safe, component-based UI
- **Tailwind CSS** - Modern, responsive styling
- **Vite Build System** - Fast development and optimized builds

### ✅ Wallet Integration
- **MetaMask Detection** - Automatic detection of MetaMask wallet
- **Coinbase Wallet Support** - Detection of Coinbase Wallet
- **WalletConnect Integration** - Support for WalletConnect protocol
- **Content Script Communication** - Secure popup-to-content script messaging

### ✅ Transaction Analysis
- **Transaction Decoder** - Decode Ethereum transaction data using ethers.js
- **Function Signature Detection** - Identify ERC-20 transfers, approvals, and contract calls
- **Plain-English Descriptions** - Convert complex transaction data to readable format

### ✅ Security Features
- **Risk Scoring System** - 1-100 risk score with detailed explanations
- **Blacklist Integration** - Check against known malicious addresses
- **Contract Verification** - Verify contracts on Etherscan
- **Scam Pattern Detection** - Identify suspicious transaction patterns

### ✅ Network & Gas Features
- **Network Detection** - Identify connected blockchain network
- **Gas Price Tracking** - Real-time gas price monitoring
- **Cost Estimation** - Calculate transaction costs in ETH and USD
- **Network Warnings** - Alert users about network-specific risks

### ✅ User Interface
- **Transaction Summary Popup** - Comprehensive transaction review interface
- **Risk Badge System** - Color-coded risk indicators
- **Network Status Display** - Current network information
- **Gas Price Dashboard** - Real-time gas price information

## 🛠️ Technical Architecture

### Project Structure
```
SentinelTX/
├── public/                 # Extension assets
│   ├── manifest.json      # Extension manifest
│   ├── background.js       # Service worker
│   ├── content.js         # Content script
│   └── icons/             # Extension icons
├── src/                   # Source code
│   ├── components/        # React components
│   ├── utils/            # Utility functions
│   └── App.tsx           # Main application
├── dist/                 # Built extension
└── package.json         # Dependencies
```

### Key Technologies
- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Blockchain**: ethers.js v6, web3modal
- **Build**: Vite, Node.js polyfills
- **Extension**: Chrome Extension Manifest V3

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Chrome browser

### Development Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/SentinelTX.git
cd SentinelTX

# Install dependencies
npm install

# Build the extension
npm run build

# Load in Chrome
# 1. Open chrome://extensions/
# 2. Enable "Developer mode"
# 3. Click "Load unpacked"
# 4. Select the 'dist' folder
```

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

## 📊 Current Status & Limitations

### ✅ What's Working
- Extension loads successfully in Chrome
- Basic popup UI with wallet detection
- Transaction decoder with ethers.js
- Risk assessment system
- Network detection
- Gas price tracking
- Content script communication

### ⚠️ Known Issues
- **MetaMask Detection**: Content script may not detect MetaMask immediately due to timing issues
- **WalletConnect**: Requires additional configuration for production use
- **API Keys**: Need proper API key management
- **Error Handling**: Limited error recovery mechanisms

### 🚧 Development Stopped At
The project development was paused at the **wallet detection and connection phase**. The main challenges encountered were:

1. **Chrome Extension Security Model** - Popups cannot directly access `window.ethereum`
2. **Content Script Timing** - MetaMask injection timing issues
3. **Node.js Polyfills** - Complex web3 library compatibility in browser environment
4. **Async Communication** - Content script to popup message passing

### 🔄 Next Steps (If Development Continues)
1. **Fix Wallet Detection** - Resolve MetaMask detection timing issues
2. **Improve Error Handling** - Add comprehensive error recovery
3. **Add Testing** - Unit tests for all components
4. **Production APIs** - Integrate real Etherscan and gas price APIs
5. **User Experience** - Polish UI/UX and add user onboarding
6. **Security Audit** - Review all security implementations
7. **Documentation** - Complete API documentation

## 🧪 Testing

### Manual Testing
1. Load extension in Chrome
2. Visit a website with MetaMask installed
3. Click extension icon
4. Check browser console for debug messages
5. Test wallet detection and connection

### Debug Information
The extension includes extensive logging:
- 🚀 Content script loading
- 🔍 Wallet detection attempts
- 📤 Message passing
- ❌ Error reporting

## 📝 API Integration

### Required APIs
- **Etherscan API** - Contract verification and transaction data
- **ETH Gas Station** - Gas price data
- **CoinGecko API** - ETH/USD price conversion

### API Keys Setup
```bash
# Get Etherscan API key from https://etherscan.io/apis
# Add to .env file
VITE_ETHERSCAN_API_KEY=your_key_here
```

## 🤝 Contributing

This project is currently in development. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **ethers.js** - Ethereum library
- **React** - UI framework
- **Tailwind CSS** - Styling framework
- **Chrome Extension APIs** - Extension functionality
- **Etherscan** - Blockchain data
- **ETH Gas Station** - Gas price data

## 📞 Contact

For questions or support, please open an issue on GitHub.

---

**Note**: This project is in active development and may have bugs or incomplete features. Use at your own risk and always verify transaction details independently.