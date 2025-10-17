# 📚 Pantou SSO - Complete Developer Guide

Welcome! This guide will help you integrate Pantou SSO into your application easily and securely.

---

## 📋 Table of Contents

1. [Introduction](#introduction)
2. [Step 1: Register and Create Project](#step-1-register-and-create-project)
3. [Step 2: Get Your API Key](#step-2-get-your-api-key)
4. [Step 3: Configuration Setup](#step-3-configuration-setup)
5. [Configuration Templates](#configuration-templates)
6. [Step 4: SDK Integration](#step-4-sdk-integration)
7. [Step 5: Implement Login](#step-5-implement-login)
8. [Security Features](#security-features)
9. [API Reference](#api-reference)
10. [Implementation Examples](#implementation-examples)
11. [Troubleshooting](#troubleshooting)

---

## Introduction

**Pantou SSO** is an enterprise-grade Single Sign-On (SSO) system that is secure and easy to use. With Pantou SSO, users can log in to your application using their Pantou account.

### Benefits of Using Pantou SSO

✅ **Secure**: Enterprise-level encryption  
✅ **Easy**: Integration in just 3 steps  
✅ **Fast**: Setup in minutes  
✅ **Scalable**: Support for millions of users  
✅ **Reliable**: 99.9% uptime  

---

## Step 1: Register and Create Project

### How to Register

1. Open **Pantou SSO Auth**: `https://pantou.web.id/sso-auth`
2. Click **"Sign Up"** on the login page
3. Fill in the registration form:
   - Email
   - Password (minimum 8 characters)
   - Full Name
4. Click **"Sign Up"**
5. Verify your email (check your inbox)

### Create a New Project

1. Login to Pantou SSO Auth: `https://pantou.web.id/sso-auth`
2. Click **"Projects"** in the sidebar
3. Click **"Create New Project"**
4. Fill in project details:
   - **Project Name**: Your application name (e.g., "My App")
   - **Description**: Short description (optional)
   - **Redirect URI**: Callback URL after login (e.g., `http://localhost:3000/auth/callback`)
   - **Allowed Domains**: Allowed domains (e.g., `localhost`, `myapp.com`)
5. Click **"Create Project"**

---

## Step 2: Get Your API Key

### How to Get API Key

1. Login to **Pantou SSO Auth**: `https://pantou.web.id/sso-auth`
2. Open your project
3. Click the **"API Keys"** tab
4. Click **"Create New API Key"**
5. Enter a label for the API key (e.g., "Development", "Production")
6. Click **"Generate"**
7. **COPY THE API KEY** that is generated (format: `pantou_xxxxx...`)
   - ⚠️ **IMPORTANT**: Keep your API key safe! Do not share it with others
   - You can only view the API key once

### Example API Key

```
pantou_f29ebfaebdc3dcfdfbb8560e9b2e648678edd941d4d1f7160a44940faefa0f14
```

---

## Step 3: Configuration Setup

### For Vite/React/Vue/Svelte Applications

#### Step 1: Create `.env.local` File

In your application root folder, create `.env.local`:

```env
# Pantou SSO Backend API URL
VITE_PANTOU_API_URL=https://api.pantou.web.id/v1

# API Key from Pantou SSO Auth
VITE_PANTOU_API_KEY=pantou_xxxxx...

# Redirect URI after login (optional)
VITE_PANTOU_REDIRECT_URI=http://localhost:3000/auth/callback

# Development mode
VITE_DEV=true
```

#### Step 2: Create `.env.example` File

Create `.env.example` for documentation (can be committed):

```env
# Pantou SSO Backend API URL
# Production: https://api.pantou.web.id/v1
# Development: http://localhost:8080/api/v1
VITE_PANTOU_API_URL=https://api.pantou.web.id/v1

# API Key from Pantou SSO Auth
# Get from: https://pantou.web.id/sso-auth
VITE_PANTOU_API_KEY=pantou_xxxxx...

# Redirect URI after login (optional)
# Must match the one registered in Pantou Console
VITE_PANTOU_REDIRECT_URI=http://localhost:3000/auth/callback

# Development mode
VITE_DEV=true
```

#### Step 3: Add to `.gitignore`

Make sure `.env.local` is not committed to repository:

```
.env.local
.env.*.local
```

### For Plain HTML Applications

Use meta tags in `<head>`:

```html
<head>
  <meta name="pantou-api-key" content="pantou_xxxxx...">
  <meta name="pantou-backend-url" content="https://api.pantou.web.id/v1">
  <meta name="pantou-redirect-uri" content="http://localhost:3000/auth/callback">
</head>
```

---

## Configuration Templates

### Template 1: `.env.local` (Development)

```env
# ============================================
# Pantou SSO Configuration - Development
# ============================================

# Backend API URL
VITE_PANTOU_API_URL=http://localhost:8080/api/v1

# API Key (get from https://pantou.web.id/sso-auth)
VITE_PANTOU_API_KEY=pantou_xxxxx...

# Redirect URI after login
VITE_PANTOU_REDIRECT_URI=http://localhost:3000/auth/callback

# Development mode
VITE_DEV=true
```

### Template 2: `.env.production` (Production)

```env
# ============================================
# Pantou SSO Configuration - Production
# ============================================

# Backend API URL (Production)
VITE_PANTOU_API_URL=https://api.pantou.web.id/v1

# API Key (Production)
VITE_PANTOU_API_KEY=pantou_xxxxx...

# Redirect URI after login (Production)
VITE_PANTOU_REDIRECT_URI=https://myapp.com/auth/callback

# Production mode
VITE_DEV=false
```

### Template 3: `pantou.config.js` (Manual Configuration)

If you want to configure manually without environment variables:

```javascript
// src/config/pantou.config.js

export const PantouConfig = {
  api: {
    // Base URL for Pantou SSO API
    baseUrl: 'https://api.pantou.web.id/v1',
    version: 'v1',
    timeout: 30000,
  },

  oauth: {
    // Redirect URI after login
    redirectUri: 'https://myapp.com/auth/callback',
    scope: 'openid profile email',
    responseType: 'code',
  },

  // API Key from Pantou Console
  apiKey: 'pantou_xxxxx...',

  security: {
    csrfProtection: true,
    requestSigning: true,
    tokenStorage: 'localStorage',
  },

  logging: {
    debug: false,
    level: 'error',
  },

  features: {
    popupLogin: true,
    rememberMe: true,
    socialLogin: false,
  },
};
```

### Template 4: HTML Meta Tags

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My App - Login</title>
  
  <!-- Pantou SSO Configuration -->
  <meta name="pantou-api-key" content="pantou_xxxxx...">
  <meta name="pantou-backend-url" content="https://api.pantou.web.id/v1">
  <meta name="pantou-redirect-uri" content="https://myapp.com/auth/callback">
  
  <!-- Pantou SSO Styles -->
  <link rel="stylesheet" href="https://asset.pantou.web.id/pantou-button.css">
</head>
<body>
  <!-- Content -->
  
  <!-- Pantou SSO SDK -->
  <script src="https://asset.pantou.web.id/pantou-client.js"></script>
</body>
</html>
```

### Template 5: Docker (Dockerfile)

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy files
COPY . .

# Install dependencies
RUN npm install

# Build
RUN npm run build

# Environment variables
ENV VITE_PANTOU_API_URL=https://api.pantou.web.id/v1
ENV VITE_PANTOU_API_KEY=${PANTOU_API_KEY}
ENV VITE_PANTOU_REDIRECT_URI=https://myapp.com/auth/callback

# Expose port
EXPOSE 3000

# Start
CMD ["npm", "run", "preview"]
```

### Template 6: GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        env:
          VITE_PANTOU_API_URL: ${{ secrets.PANTOU_API_URL }}
          VITE_PANTOU_API_KEY: ${{ secrets.PANTOU_API_KEY }}
          VITE_PANTOU_REDIRECT_URI: ${{ secrets.PANTOU_REDIRECT_URI }}
        run: npm run build
      
      - name: Deploy
        run: npm run deploy
```

---

## Step 4: SDK Integration

### Method 1: CDN (Easiest)

Add script in `<head>` or before closing `</body>`:

```html
<!-- CSS for button styling -->
<link rel="stylesheet" href="https://asset.pantou.web.id/pantou-button.css">

<!-- JavaScript SDK -->
<script src="https://asset.pantou.web.id/pantou-client.js"></script>
```

### Method 2: For Vite/React/Vue/Svelte Applications

Import configuration:

```javascript
import { PantouConfig, validatePantouConfig } from '@/config/pantou.config.js';

// Validate configuration
if (!validatePantouConfig()) {
  console.error('Pantou SSO configuration is invalid');
}
```

---

## Step 5: Implement Login

### Method 1: Using Automatic Button

```html
<!-- Button will automatically show login popup -->
<button class="pantou-login-btn">Login with Pantou</button>

<script src="https://asset.pantou.web.id/pantou-client.js"></script>
<script>
  const pantou = new PantouSSO({
    apiKey: 'pantou_xxxxx...',
    backendUrl: 'https://api.pantou.web.id/v1',
    redirectUri: window.location.origin + '/callback',
    onSuccess: (user, token) => {
      console.log('Login successful!', user);
      // Save token
      localStorage.setItem('pantou_token', token);
      localStorage.setItem('pantou_user', JSON.stringify(user));
      // Redirect to dashboard
      window.location.href = '/dashboard';
    },
    onError: (error) => {
      console.error('Login failed:', error);
      alert('Login failed: ' + error.message);
    }
  });
</script>
```

### Method 2: Using JavaScript Manual

```javascript
// Initialize Pantou SSO
const pantou = new PantouSSO({
  apiKey: 'pantou_xxxxx...',
  backendUrl: 'https://api.pantou.web.id/v1',
  redirectUri: 'http://localhost:3000/auth/callback',
  onSuccess: handleLoginSuccess,
  onError: handleLoginError
});

// Login button
document.getElementById('loginBtn').addEventListener('click', () => {
  pantou.login();
});

// Handle login success
function handleLoginSuccess(user, token) {
  console.log('User:', user);
  console.log('Token:', token);
  
  // Save data
  localStorage.setItem('pantou_token', token);
  localStorage.setItem('pantou_user', JSON.stringify(user));
  
  // Redirect
  window.location.href = '/dashboard';
}

// Handle login error
function handleLoginError(error) {
  console.error('Error:', error);
  alert('Login failed: ' + error.message);
}

// Check if user already logged in
if (pantou.isAuthenticated()) {
  const user = pantou.getCurrentUser();
  console.log('User already logged in:', user);
}

// Logout
function logout() {
  pantou.logout();
  window.location.href = '/';
}
```

### Method 3: For Svelte/React/Vue

```javascript
// In your component
import { PantouConfig } from '@/config/pantou.config.js';

const config = {
  apiKey: PantouConfig.apiKey,
  backendUrl: 'https://api.pantou.web.id/v1',
  redirectUri: PantouConfig.oauth.redirectUri,
  onSuccess: handleLoginSuccess,
  onError: handleLoginError
};

const pantou = new window.PantouSSO(config);

function handleLoginSuccess(user, token) {
  // Handle success
}

function handleLoginError(error) {
  // Handle error
}
```

---

## Security Features

Pantou SSO comes with enterprise-grade security features:

### 1. Rate Limiting

**Purpose**: Prevent brute force attacks

- **Limit**: 100 requests per minute per IP
- **Behavior**: Requests exceeding the limit are rejected with status 429

**Response**:
```json
{
  "status": "error",
  "message": "Too many requests",
  "error": "Rate limit exceeded"
}
```

### 2. Login Security Check

**Purpose**: Detect and prevent suspicious activity

- **Max Failed Attempts**: 5 attempts
- **Lockout Duration**: 15 minutes
- **Suspicious Activity Detection**:
  - 3+ attempts within 1 minute → Blocked
  - Multiple failed attempts → Account locked

**Response when locked**:
```json
{
  "status": "error",
  "message": "Too many failed login attempts",
  "error": "Account locked. Try again after 15 minutes"
}
```

### 3. Input Validation

**Purpose**: Prevent injection attacks

- **Content-Type**: Only accepts `application/json`
- **Request Size**: Max 1MB per request
- **Email Validation**: Email format must be valid
- **Password Validation**: Minimum 8 characters

### 4. Security Headers

**Purpose**: Protection from various web attacks

```
X-Frame-Options: DENY                           # Clickjacking protection
X-Content-Type-Options: nosniff                 # MIME sniffing protection
X-XSS-Protection: 1; mode=block                 # XSS protection
Content-Security-Policy: strict rules           # CSP protection
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### 5. JWT Token Security

**Purpose**: Secure token-based authentication

- **Algorithm**: HS256 (HMAC with SHA-256)
- **Expiration**: Configurable (default: 24 hours)
- **Signature Verification**: Every request is verified
- **Token Storage**: localStorage (or sessionStorage)

### 6. CORS Protection

**Purpose**: Prevent unauthorized cross-origin requests

- **Allowed Origins**: Only registered domains
- **Allowed Methods**: GET, POST, PUT, PATCH, DELETE, OPTIONS
- **Credentials**: Enabled for cookie-based auth

### 7. API Key Validation

**Purpose**: Ensure only authorized applications

- **Validation**: Every request must include valid API key
- **Hashing**: API key is hashed with bcrypt
- **Status Check**: Only 'active' API keys are accepted

---

## API Reference

### Endpoint: POST `/auth/universal-login`

**Description**: Login with email and password

**Request**:
```bash
curl -X POST https://api.pantou.web.id/v1/auth/universal-login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response Success (200)**:
```json
{
  "status": "success",
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user",
    "email_verified": true,
    "created_at": "2024-10-17T12:00:00Z"
  },
  "timestamp": 1729161600
}
```

**Response Error (401)**:
```json
{
  "status": "error",
  "message": "Login failed",
  "error": "Invalid email or password"
}
```

**Response Error (429 - Rate Limited)**:
```json
{
  "status": "error",
  "message": "Too many requests",
  "error": "Rate limit exceeded"
}
```

### Endpoint: POST `/auth/validate-api-key`

**Description**: Validate API key

**Request**:
```bash
curl -X POST https://api.pantou.web.id/v1/auth/validate-api-key \
  -H "Content-Type: application/json" \
  -d '{
    "api_key": "pantou_xxxxx..."
  }'
```

**Request Body**:
```json
{
  "api_key": "pantou_f29ebfaebdc3dcfdfbb8560e9b2e648678edd941d4d1f7160a44940faefa0f14"
}
```

**Response Success (200)**:
```json
{
  "status": "success",
  "message": "API key is valid",
  "api_key_id": "550e8400-e29b-41d4-a716-446655440000",
  "project_id": "660e8400-e29b-41d4-a716-446655440000",
  "label": "Development API Key"
}
```

**Response Error (401)**:
```json
{
  "status": "error",
  "message": "Invalid API key",
  "error": "API key not found or inactive"
}
```

### Endpoint: POST `/auth/refresh`

**Description**: Refresh access token

**Request**:
```bash
curl -X POST https://api.pantou.web.id/v1/auth/refresh \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer OLD_TOKEN" \
  -d '{}'
```

**Response Success (200)**:
```json
{
  "status": "success",
  "message": "Token refreshed",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expires_in": 86400
}
```

---

## Implementation Examples

### Example 1: Plain HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login - My App</title>
  
  <!-- Pantou SSO CSS -->
  <link rel="stylesheet" href="https://asset.pantou.web.id/pantou-button.css">
  
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #f3f4f6;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
    }
    .container {
      background: white;
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      max-width: 400px;
      width: 100%;
    }
    h1 { margin-top: 0; color: #111; }
    .error { color: #dc2626; margin: 10px 0; }
    .success { color: #059669; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Login to My App</h1>
    <div id="message"></div>
    
    <!-- Login Button -->
    <button class="pantou-login-btn pantou-btn-block">
      Login with Pantou
    </button>
  </div>

  <!-- Pantou SSO SDK -->
  <script src="https://asset.pantou.web.id/pantou-client.js"></script>
  <script>
    const pantou = new PantouSSO({
      apiKey: 'pantou_xxxxx...',
      backendUrl: 'https://api.pantou.web.id/v1',
      redirectUri: window.location.origin + '/callback',
      onSuccess: (user, token) => {
        console.log('Login successful!', user);
        localStorage.setItem('pantou_token', token);
        localStorage.setItem('pantou_user', JSON.stringify(user));
        window.location.href = '/dashboard';
      },
      onError: (error) => {
        console.error('Login failed:', error);
        document.getElementById('message').innerHTML = 
          '<div class="error">❌ ' + error.message + '</div>';
      }
    });

    // Check if already logged in
    if (pantou.isAuthenticated()) {
      window.location.href = '/dashboard';
    }
  </script>
</body>
</html>
```

### Example 2: React Component

```jsx
import { useEffect, useState } from 'react';

export default function LoginPage() {
  const [error, setError] = useState('');
  const [pantou, setPantou] = useState(null);

  useEffect(() => {
    // Load SDK
    const script = document.createElement('script');
    script.src = 'https://asset.pantou.web.id/pantou-client.js';
    script.onload = () => {
      const sso = new window.PantouSSO({
        apiKey: process.env.REACT_APP_PANTOU_API_KEY,
        backendUrl: 'https://api.pantou.web.id/v1',
        redirectUri: window.location.origin + '/callback',
        onSuccess: (user, token) => {
          localStorage.setItem('pantou_token', token);
          localStorage.setItem('pantou_user', JSON.stringify(user));
          window.location.href = '/dashboard';
        },
        onError: (error) => {
          setError(error.message);
        }
      });
      setPantou(sso);
    };
    document.head.appendChild(script);
  }, []);

  return (
    <div className="login-container">
      <h1>Login to My App</h1>
      {error && <div className="error">{error}</div>}
      <button className="pantou-login-btn pantou-btn-block">
        Login with Pantou
      </button>
    </div>
  );
}
```

### Example 3: Svelte Component

```svelte
<script>
  import { onMount } from 'svelte';
  import { PantouConfig } from '@/config/pantou.config.js';

  let error = '';
  let pantou = null;

  onMount(() => {
    const script = document.createElement('script');
    script.src = 'https://asset.pantou.web.id/pantou-client.js';
    script.onload = () => {
      pantou = new window.PantouSSO({
        apiKey: PantouConfig.apiKey,
        backendUrl: 'https://api.pantou.web.id/v1',
        redirectUri: PantouConfig.oauth.redirectUri,
        onSuccess: (user, token) => {
          localStorage.setItem('pantou_token', token);
          localStorage.setItem('pantou_user', JSON.stringify(user));
          window.location.href = '/dashboard';
        },
        onError: (err) => {
          error = err.message;
        }
      });
    };
    document.head.appendChild(script);
  });
</script>

<div class="login-container">
  <h1>Login to My App</h1>
  {#if error}
    <div class="error">{error}</div>
  {/if}
  <button class="pantou-login-btn pantou-btn-block">
    Login with Pantou
  </button>
</div>

<style>
  .login-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 40px;
  }
  .error {
    color: #dc2626;
    margin: 10px 0;
  }
</style>
```

---

## Troubleshooting

### ❌ Error: "API Key is required"

**Cause**: API key not found or not configured

**Solution**:
1. Make sure API key is copied from Pantou Console
2. Check `.env.local` or meta tag
3. Restart development server

### ❌ Error: "Backend URL is required"

**Cause**: Backend URL not configured

**Solution**:
1. Set `VITE_PANTOU_API_URL` in `.env.local`
2. Or pass `backendUrl` when initializing PantouSSO
3. Default: `https://api.pantou.web.id/v1`

### ❌ Error: "Invalid API key"

**Cause**: API key is not valid or not registered

**Solution**:
1. Verify API key in Pantou Console
2. Make sure API key status is "active"
3. Generate a new API key if needed

### ❌ Error: "Too many requests"

**Cause**: Rate limit exceeded

**Solution**:
1. Wait a few minutes before trying again
2. Limit: 100 requests per minute per IP
3. For production, contact support to increase limit

### ❌ Error: "Account locked"

**Cause**: Too many failed login attempts

**Solution**:
1. Wait 15 minutes before trying again
2. Make sure email and password are correct
3. Reset password if forgotten

### ❌ Login button not showing

**Cause**: CSS not loaded or SDK not loaded

**Solution**:
1. Make sure CDN CSS is included: `https://asset.pantou.web.id/pantou-button.css`
2. Make sure SDK is loaded: `https://asset.pantou.web.id/pantou-client.js`
3. Check browser console for error messages

### ❌ Redirect URI mismatch

**Cause**: Redirect URI in config doesn't match registered one

**Solution**:
1. Open Pantou Console → Project Settings
2. Make sure Redirect URI is registered correctly
3. Example: `http://localhost:3000/auth/callback`

---

## Best Practices

### 1. Security

✅ **Always use HTTPS** in production  
✅ **Never hardcode API key** in code  
✅ **Use environment variables**  
✅ **Don't share API key** with others  
✅ **Rotate API key** regularly  

### 2. Configuration

✅ **Use `.env.local`** for development  
✅ **Use environment variables** in production  
✅ **Validate configuration** on startup  
✅ **Handle configuration errors** gracefully  

### 3. Error Handling

✅ **Catch all errors** from SDK  
✅ **Show user-friendly error messages**  
✅ **Log errors** for debugging  
✅ **Implement retry logic** for network errors  

### 4. Token Management

✅ **Save token** in localStorage or sessionStorage  
✅ **Include token** in every API request  
✅ **Refresh token** before expiration  
✅ **Clear token** on logout  

---

## Support & Contact

If you have questions or need help:

- 📧 **Email**: support@pantou.id
- 📚 **Documentation**: https://docs.pantou.id
- 💬 **Discord**: https://discord.gg/pantou
- 🐛 **Issues**: https://github.com/pantou/sso/issues

---

## License

Pantou SSO Client SDK is MIT licensed.

---

**You're all set! Happy coding! 🚀**
