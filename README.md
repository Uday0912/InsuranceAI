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

## 📁 Project Structure

### Frontend (Client)

```
client/
├── src/
│   ├── api/              # API service functions
│   │   ├── authApi.js
│   │   ├── customerApi.js
│   │   ├── dashboardApi.js
│   │   ├── predictionApi.js
│   │   └── axiosInstance.js
│   ├── components/       # Reusable React components
│   │   ├── customers/
│   │   ├── dashboard/
│   │   ├── layout/
│   │   └── prediction/
│   ├── context/          # React context providers
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/            # Page components
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── CustomersPage.jsx
│   │   ├── AddCustomer.jsx
│   │   ├── CustomerDetails.jsx
│   │   ├── PredictionPage.jsx
│   │   ├── PredictionHistoryPage.jsx
│   │   └── ReportsPage.jsx
│   ├── routes/           # Route configuration
│   │   └── AppRoutes.jsx
│   ├── styles/           # Global styles
│   │   └── global.css
│   ├── App.jsx           # Main App component
│   └── main.jsx          # Entry point
├── index.html
├── package.json
└── vite.config.js
```

### Backend (Server)

```
server/
├── src/
│   ├── config/           # Configuration files
│   │   └── db.js
│   ├── controllers/      # Route controllers
│   │   ├── authController.js
│   │   ├── customerController.js
│   │   ├── dashboardController.js
│   │   └── predictionController.js
│   ├── middleware/       # Express middleware
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/           # Mongoose models
│   │   ├── User.js
│   │   ├── Customer.js
│   │   └── Prediction.js
│   ├── routes/           # API routes
│   │   ├── authRoutes.js
│   │   ├── customerRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── predictionRoutes.js
│   ├── services/         # Business logic services
│   │   ├── analyticsService.js
│   │   └── mlService.js
│   ├── scripts/          # Utility scripts
│   │   └── seedCustomers.js
│   ├── utils/            # Helper utilities
│   │   ├── generateToken.js
│   │   └── responseHelpers.js
│   └── index.js          # Server entry point
└── package.json
```

### ML Service

```
ml-service/
├── app.py               # Flask application
├── train.py             # Model training script
├── requirements.txt     # Python dependencies
└── models/              # Trained model files (generated)
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Customers
- `GET /api/customers` - Get all customers (protected)
- `GET /api/customers/:id` - Get customer by ID (protected)
- `POST /api/customers` - Create new customer (protected)
- `PUT /api/customers/:id` - Update customer (protected)
- `DELETE /api/customers/:id` - Delete customer (protected)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics (protected)
- `GET /api/dashboard/trends` - Get conversion trends (protected)

### Predictions
- `POST /api/predictions` - Create a new prediction (protected)
- `GET /api/predictions` - Get all predictions (protected)
- `GET /api/predictions/:id` - Get prediction by ID (protected)

### Health Check
- `GET /api/health` - Server health check

## 🤖 ML Service Endpoints

- `POST /predict` - Get conversion prediction
- `POST /train` - Train the model (placeholder)

## 🗄️ Database Models

### User
- `name`: String
- `email`: String (unique)
- `password`: String (hashed)
- `createdAt`: Date

### Customer
- `name`: String
- `email`: String
- `phone`: String
- `age`: Number
- `policyType`: String
- `duration`: Number
- `numCalls`: Number
- `conversionStatus`: String
- `createdAt`: Date

### Prediction
- `customerId`: ObjectId (reference to Customer)
- `probability`: Number
- `priority`: String
- `features`: Object
- `createdAt`: Date

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. After successful login, a token is returned and should be included in subsequent requests:

```
Authorization: Bearer <token>
```

## 🧪 Testing

### Seed Database (Optional)

To populate the database with sample data:

```bash
cd insureai/server
node src/scripts/seedCustomers.js
```

## 🏗️ Building for Production

### Build Frontend

```bash
cd insureai/client
npm run build
```

The production build will be in the `dist/` directory.

### Start Production Server

```bash
cd insureai/server
npm start
```

## 📦 Technologies Used

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Vite** - Build tool and dev server
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### ML Service
- **Python** - Programming language
- **Flask** - Web framework
- **scikit-learn** - Machine learning library
- **pandas** - Data manipulation
- **numpy** - Numerical computing

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check service status
- Verify connection string in `.env` file
- Check if MongoDB is listening on the default port (27017)

### Port Already in Use
- Change the port in the respective `.env` files
- Or stop the process using the port

### Python Dependencies Issues
- Ensure you're using Python 3.8+
- Try: `pip install --upgrade pip` then reinstall requirements
- Use a virtual environment: `python -m venv venv` then activate it

### CORS Issues
- Verify the client URL is included in the server's CORS configuration
- Check that the client is running on the expected port (5173 for Vite)

## 📞 Support

For issues and questions, please open an issue on the repository.

---

**Note**: Make sure to set up your environment variables before running the application. The default configuration assumes local development setup.
