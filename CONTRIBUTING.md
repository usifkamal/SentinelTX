# Contributing to SentinelTX

Thank you for your interest in contributing to SentinelTX! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues
- Use the GitHub issue tracker
- Search existing issues first
- Provide detailed information
- Include console output and screenshots

### Suggesting Features
- Use the feature request template
- Describe the use case clearly
- Consider implementation complexity
- Align with project goals

### Code Contributions
- Fork the repository
- Create a feature branch
- Make your changes
- Test thoroughly
- Submit a pull request

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+
- Chrome browser
- Git
- Basic knowledge of React, TypeScript, and Chrome Extensions

### Getting Started
```bash
# Fork and clone the repository
git clone https://github.com/yourusername/SentinelTX.git
cd SentinelTX

# Install dependencies
npm install

# Create environment file
cp env.example .env
# Edit .env with your API keys

# Build the extension
npm run build
```

### Development Workflow
1. **Create a branch**: `git checkout -b feature/your-feature-name`
2. **Make changes**: Implement your feature or fix
3. **Test thoroughly**: Test in Chrome with various scenarios
4. **Commit changes**: Use descriptive commit messages
5. **Push to GitHub**: `git push origin feature/your-feature-name`
6. **Create Pull Request**: Use the PR template

## 📋 Code Standards

### TypeScript
- Use strict mode
- Define proper types
- Avoid `any` type
- Use interfaces for complex objects

### React
- Use functional components
- Use hooks appropriately
- Keep components small and focused
- Use proper prop types

### Styling
- Use Tailwind CSS classes
- Follow responsive design principles
- Maintain consistent spacing
- Use semantic color names

### Chrome Extension
- Follow Manifest V3 guidelines
- Minimize permissions
- Use secure messaging
- Handle errors gracefully

## 🧪 Testing Guidelines

### Manual Testing
- [ ] Extension loads without errors
- [ ] Popup opens and displays correctly
- [ ] Wallet detection works
- [ ] Content script communication
- [ ] Transaction analysis features
- [ ] Error handling works properly

### Test Scenarios
1. **Fresh Installation**: Test on clean Chrome profile
2. **With MetaMask**: Test with MetaMask installed and unlocked
3. **Without MetaMask**: Test wallet detection fallback
4. **Different Networks**: Test on various blockchain networks
5. **Error Cases**: Test with invalid data and network errors

### Debug Information
- Check browser console for errors
- Use extension popup console
- Monitor content script logs
- Test background script functionality

## 📝 Documentation

### Code Documentation
- Comment complex logic
- Use JSDoc for functions
- Explain non-obvious decisions
- Update README if needed

### Commit Messages
Use conventional commit format:
```
feat: add wallet detection retry mechanism
fix: resolve MetaMask detection timing issue
docs: update installation instructions
test: add unit tests for transaction decoder
```

## 🚀 Pull Request Process

### Before Submitting
- [ ] Code follows project standards
- [ ] All tests pass
- [ ] No console errors
- [ ] Documentation updated
- [ ] Commit messages are clear

### PR Description
- Describe what was changed
- Explain why the change was needed
- Include testing information
- Reference related issues

### Review Process
- Maintainers will review your code
- Address feedback promptly
- Make requested changes
- Keep PR focused and small

## 🐛 Bug Reports

### Required Information
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Console output
- Screenshots if applicable

### Bug Report Template
Use the GitHub issue template for consistency.

## 💡 Feature Requests

### Evaluation Criteria
- Aligns with project goals
- Solves a real problem
- Feasible to implement
- Benefits multiple users
- Doesn't break existing functionality

### Implementation
- Start with small, focused changes
- Consider backward compatibility
- Plan for testing
- Document new features

## 🏷️ Issue Labels

### Bug Labels
- `bug` - Something isn't working
- `high-priority` - Critical issue
- `low-priority` - Minor issue

### Feature Labels
- `enhancement` - New feature request
- `good-first-issue` - Good for newcomers
- `help-wanted` - Community help needed

### Status Labels
- `in-progress` - Currently being worked on
- `needs-review` - Ready for review
- `blocked` - Waiting on something else

## 📞 Getting Help

### Resources
- GitHub Discussions
- Issue tracker
- Documentation
- Code comments

### Questions
- Search existing issues first
- Ask specific questions
- Provide context
- Be patient for responses

## 🎯 Project Goals

### Primary Objectives
- Enhance Ethereum transaction security
- Provide clear transaction analysis
- Support multiple wallet types
- Educate users about DeFi risks

### Technical Goals
- Maintainable codebase
- Comprehensive testing
- Good documentation
- Security best practices

## 📄 License

By contributing to SentinelTX, you agree that your contributions will be licensed under the MIT License.

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

---

**Thank you for contributing to SentinelTX! 🚀**
