#!/bin/bash

echo "🚀 NFT Marketplace Setup Script"
echo "================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if required tools are installed
check_requirements() {
    print_status "Checking requirements..."

    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+"
        exit 1
    fi

    if ! command -v go &> /dev/null; then
        print_error "Go is not installed. Please install Go 1.20+"
        exit 1
    fi

    if ! command -v git &> /dev/null; then
        print_error "Git is not installed. Please install Git"
        exit 1
    fi

    print_status "All requirements are met!"
}

# Setup Smart Contracts
setup_contracts() {
    print_status "Setting up Smart Contracts..."
    cd contracts

    if [ ! -f "package.json" ]; then
        print_error "package.json not found in contracts directory"
        exit 1
    fi

    npm install
    print_status "Smart Contracts dependencies installed"

    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        cp .env.example .env 2>/dev/null || echo "Please create .env file manually"
        print_warning "Please configure your .env file with your private key and RPC URLs"
    fi

    cd ..
}

# Setup Backend
setup_backend() {
    print_status "Setting up Backend..."
    cd backend

    if [ ! -f "go.mod" ]; then
        print_error "go.mod not found in backend directory"
        exit 1
    fi

    go mod tidy
    print_status "Backend dependencies installed"

    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        cp .env.example .env 2>/dev/null || echo "Please create .env file manually"
        print_warning "Please configure your .env file with your database and blockchain settings"
    fi

    cd ..
}

# Setup Frontend
setup_frontend() {
    print_status "Setting up Frontend..."
    cd frontend

    if [ ! -f "package.json" ]; then
        print_error "package.json not found in frontend directory"
        exit 1
    fi

    npm install
    print_status "Frontend dependencies installed"

    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        cp .env.example .env 2>/dev/null || echo "Please create .env file manually"
        print_warning "Please configure your .env file with your API and contract addresses"
    fi

    cd ..
}

# Main setup function
main() {
    echo "Starting NFT Marketplace setup..."

    check_requirements
    setup_contracts
    setup_backend
    setup_frontend

    echo ""
    echo "🎉 Setup completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Configure your .env files in each directory"
    echo "2. Deploy smart contracts: cd contracts && npx hardhat run scripts/deploy.js --network sepolia"
    echo "3. Start backend: cd backend && go run main.go"
    echo "4. Start frontend: cd frontend && npm run dev"
    echo ""
    echo "For detailed instructions, see README.md"
}

# Run main function
main