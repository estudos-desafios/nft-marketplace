#!/bin/bash

echo "🚀 Setting up NFT Marketplace for local development..."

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

    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed"
        exit 1
    fi

    print_status "All requirements are met!"
}

# Setup Backend
setup_backend() {
    print_status "Setting up Backend..."
    cd backend

    # Copy environment file if it doesn't exist
    if [ ! -f .env ]; then
        cp env.example .env
        print_warning "Created .env file. Please edit it with your configuration."
    fi

    # Install Go dependencies
    go mod tidy
    print_status "Backend dependencies installed!"

    cd ..
}

# Setup Frontend
setup_frontend() {
    print_status "Setting up Frontend..."
    cd frontend

    # Copy environment file if it doesn't exist
    if [ ! -f .env ]; then
        cp env.example .env
        print_warning "Created .env file. Please edit it with your configuration."
    fi

    # Install npm dependencies
    npm install
    print_status "Frontend dependencies installed!"

    cd ..
}

# Setup Smart Contracts
setup_contracts() {
    print_status "Setting up Smart Contracts..."
    cd contracts

    # Copy environment file if it doesn't exist
    if [ ! -f .env ]; then
        cp env.example .env
        print_warning "Created .env file. Please edit it with your configuration."
    fi

    # Install npm dependencies
    npm install
    print_status "Smart contracts dependencies installed!"

    cd ..
}

# Main setup function
main() {
    check_requirements
    setup_backend
    setup_frontend
    setup_contracts

    echo ""
    print_status "Setup completed successfully!"
    echo ""
    echo "📋 Next steps:"
    echo "1. Edit the .env files in each directory with your configuration"
    echo "2. Run the backend: cd backend && go run main.go"
    echo "3. Run the frontend: cd frontend && npm run dev"
    echo "4. Deploy contracts: cd contracts && npx hardhat run scripts/deploy.js --network sepolia"
    echo ""
    echo "🌐 URLs:"
    echo "   Frontend: http://localhost:3000"
    echo "   Backend API: http://localhost:8080"
    echo "   API Health: http://localhost:8080/health"
}

# Run main function
main