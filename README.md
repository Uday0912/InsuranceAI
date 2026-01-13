# InsureAI

A full-stack insurance conversion prediction platform that uses machine learning to predict customer conversion probability and helps insurance companies manage customers, track analytics, and make data-driven decisions.

## 🚀 Features

- **User Authentication**: Secure registration and login system with JWT tokens
- **Customer Management**: Add, view, and manage customer information
- **Conversion Prediction**: ML-powered prediction of customer conversion probability
- **Analytics Dashboard**: Real-time KPIs, conversion trends, and policy type analytics
- **Prediction History**: Track and review past predictions
- **Reports**: Generate comprehensive reports on customer data and predictions
- **Theme Support**: Light and dark mode support
- **Responsive Design**: Modern, intuitive UI built with React

## 🏗️ Architecture

The application follows a microservices architecture with three main components:

1. **Frontend (Client)**: React application with Vite
2. **Backend (Server)**: Node.js/Express REST API
3. **ML Service**: Python Flask service for machine learning predictions

```
insureai/
├── client/          # React frontend application
├── server/          # Node.js/Express backend API
├── ml-service/      # Python Flask ML service
└── dataset/         # Training data for ML models
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **Python** (v3.8 or higher)
- **MongoDB** (v4.4 or higher) - Make sure MongoDB is running locally or provide a connection string
- **pip** (Python package manager)

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd Insurance
```

### 2. Install all dependencies

From the root directory, run:

```bash
npm run install:all
```

This command will:
- Install client dependencies (`npm install` in `client/`)
- Install server dependencies (`npm install` in `server/`)
- Install Python ML service dependencies (`pip install -r ml-service/requirements.txt`)

### 3. Environment Setup

#### Server Environment Variables

Create a `.env` file in the `insureai/server/` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insureai
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

#### ML Service Environment Variables (Optional)

Create a `.env` file in the `insureai/ml-service/` directory (or set environment variables):

```env
HOST=0.0.0.0
PORT=8000
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Windows (if MongoDB is installed as a service, it should start automatically)
# Or start manually:
mongod

# On macOS (using Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

## 🚀 Running the Application

### Development Mode

From the root directory, run all services concurrently:

```bash
npm run dev
```

This will start:
- **Client**: `http://localhost:5173` (Vite dev server)
- **Server**: `http://localhost:5000` (Express API)
- **ML Service**: `http://localhost:8000` (Flask ML service)

### Running Services Individually

If you prefer to run services separately:

```bash
# Terminal 1 - Start client
npm run client

# Terminal 2 - Start server
npm run server

# Terminal 3 - Start ML service
npm run ml
```

**Note**: Make sure to set up your environment variables before running the application. The default configuration assumes local development setup.
