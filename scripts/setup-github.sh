#!/bin/bash

# SentinelTX GitHub Setup Script
# This script helps set up the project for GitHub publication

echo "🚀 Setting up SentinelTX for GitHub publication..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: SentinelTX Chrome Extension"
fi

# Check if remote origin exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔗 Please add your GitHub repository as origin:"
    echo "git remote add origin https://github.com/yourusername/SentinelTX.git"
    echo ""
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "⚠️  Please edit .env file with your API keys"
fi

# Build the project
echo "🔨 Building the project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi

# Check if all required files exist
echo "📋 Checking required files..."

required_files=(
    "README.md"
    "LICENSE"
    "CONTRIBUTING.md"
    "DEVELOPMENT.md"
    ".gitignore"
    "package.json"
    "dist/manifest.json"
    "dist/background.js"
    "dist/content.js"
    "dist/index.html"
)

missing_files=()

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        missing_files+=("$file")
    fi
done

if [ ${#missing_files[@]} -eq 0 ]; then
    echo "✅ All required files present!"
else
    echo "❌ Missing files:"
    printf '%s\n' "${missing_files[@]}"
    exit 1
fi

echo ""
echo "🎉 Setup complete! Next steps:"
echo "1. Edit .env file with your API keys"
echo "2. Update package.json with your information"
echo "3. Add your GitHub repository as origin"
echo "4. Push to GitHub: git push -u origin main"
echo "5. Create a release on GitHub"
echo ""
echo "📚 Documentation:"
echo "- README.md: Project overview and setup"
echo "- DEVELOPMENT.md: Development guide"
echo "- CONTRIBUTING.md: Contribution guidelines"
echo ""
echo "🚀 Happy coding!"
