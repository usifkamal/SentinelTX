# SentinelTX Development Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Chrome browser
- Git

### Initial Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/SentinelTX.git
cd SentinelTX

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your API keys
```

### Development Workflow
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint

# Preview built extension
npm run preview
```

## 🏗️ Project Architecture

### File Structure
```
src/
├── components/          # React components
│   ├── GasPriceTracker.tsx
│   ├── NetworkDetector.tsx
│   ├── TransactionRiskBadge.tsx
│   └── TransactionSummaryPopup.tsx
├── utils/              # Utility functions
│   ├── checkTransactionRisk.ts
│   ├── networkDetector.ts
│   ├── txDecoder.ts
│   └── blacklist.json
├── App.tsx             # Main application
└── main.tsx           # Entry point

public/
├── manifest.json      # Extension manifest
├── background.js       # Service worker
├── content.js         # Content script
└── icons/            # Extension icons
```

### Key Components

#### 1. App.tsx - Main Application
- Manages wallet connection state
- Handles popup-to-content script communication
- Integrates all components

#### 2. Content Script (public/content.js)
- Detects injected wallets (MetaMask, Coinbase)
- Communicates with popup via chrome.runtime.sendMessage
- Handles wallet events (account changes, chain changes)

#### 3. Background Script (public/background.js)
- Service worker for extension
- Handles extension lifecycle events
- Manages inter-script communication

#### 4. Transaction Analysis
- **txDecoder.ts** - Decodes transaction data
- **checkTransactionRisk.ts** - Risk assessment
- **networkDetector.ts** - Network detection

## 🔧 Development Challenges

### 1. Chrome Extension Security Model
**Problem**: Popups cannot directly access `window.ethereum`
**Solution**: Use content scripts for wallet detection

### 2. Node.js Polyfills
**Problem**: Web3 libraries require Node.js modules in browser
**Solution**: Vite configuration with polyfills

### 3. Async Communication
**Problem**: Content script to popup message passing
**Solution**: Chrome runtime messaging API

## 🧪 Testing

### Manual Testing Checklist
- [ ] Extension loads in Chrome
- [ ] Popup opens without errors
- [ ] Wallet detection works
- [ ] Content script communication
- [ ] Transaction analysis
- [ ] Risk assessment
- [ ] Network detection

### Debug Tools
- Chrome DevTools Console
- Extension popup console
- Content script console
- Background script console

## 🐛 Common Issues

### 1. "require is not defined"
**Cause**: Node.js modules in browser environment
**Fix**: Check vite.config.ts polyfills

### 2. "MetaMask not found"
**Cause**: Content script timing issues
**Fix**: Implement retry mechanism

### 3. "Content script not available"
**Cause**: Script injection failure
**Fix**: Check manifest.json permissions

## 📦 Building & Deployment

### Build Process
```bash
# TypeScript compilation
tsc -b

# Vite build
vite build

# Output in dist/ folder
```

### Chrome Web Store Preparation
1. Build the extension (`npm run build`)
2. Zip the `dist/` folder
3. Upload to Chrome Web Store Developer Dashboard

## 🔐 Security Considerations

### Permissions
- `host_permissions: ["<all_urls>"]` - For content script access
- `scripting` - For script injection
- `storage` - For extension data

### Best Practices
- Never access private keys
- Validate all user inputs
- Sanitize API responses
- Use HTTPS for all API calls

## 📊 Performance Optimization

### Bundle Size
- Code splitting with Vite
- External dependencies
- Tree shaking

### Runtime Performance
- Lazy loading components
- Debounced API calls
- Efficient state management

## 🚀 Future Enhancements

### Phase 1: Core Features
- [ ] Fix wallet detection
- [ ] Improve error handling
- [ ] Add comprehensive testing

### Phase 2: Advanced Features
- [ ] Multi-chain support
- [ ] Advanced scam detection
- [ ] User preferences
- [ ] Analytics dashboard

### Phase 3: Production
- [ ] Chrome Web Store submission
- [ ] User documentation
- [ ] Community features

## 🤝 Contributing

### Code Style
- Use TypeScript strict mode
- Follow React best practices
- Use Tailwind CSS for styling
- Write descriptive commit messages

### Pull Request Process
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Review Checklist
- [ ] Code follows project conventions
- [ ] All tests pass
- [ ] No console errors
- [ ] Documentation updated
- [ ] Security considerations addressed

## 📞 Support

For development questions:
- Open an issue on GitHub
- Check existing issues
- Review documentation
- Ask in discussions

---

**Happy Coding! 🚀**
