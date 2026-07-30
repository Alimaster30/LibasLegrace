# Setup Instructions

## Prerequisites
- Node.js installed
- Firebase account
- Stripe account

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Enable Authentication (Email/Password)
4. Enable Firestore Database
5. Copy your Firebase configuration

### 3. Stripe Setup
1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get your Publishable Key from API keys section

### 4. Environment Variables
1. Create a `.env` file in the root directory
2. Copy contents from `.env.example`
3. Replace placeholders with your actual credentials:

```env
REACT_APP_FIREBASE_API_KEY=your_actual_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id

REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
```

### 5. Run the Application
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Features Implemented
- ✅ Firebase Authentication (Login/Signup)
- ✅ Stripe Payment Integration
- ✅ Environment variable configuration
- ✅ Secure credential management

## Deployment
Before deploying, ensure:
1. All environment variables are set in your hosting platform
2. Firebase security rules are configured
3. Stripe webhook endpoints are set up (for production)

## Notes
- Never commit `.env` file to version control
- Use `.env.example` as a template
- For production, use Stripe live keys instead of test keys
