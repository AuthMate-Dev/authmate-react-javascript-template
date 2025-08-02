# 🔐 AuthMate React Template

A complete, production-ready React authentication template built with modern technologies and best practices. AuthMate provides everything you need to implement secure user authentication in your React applications.

![AuthMate Template](https://img.shields.io/badge/React-18.2.0-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.0-38B2AC?logo=tailwind-css)
![React Router](https://img.shields.io/badge/React%20Router-6.8.0-CA4245?logo=react-router)

## ✨ Features

### 🔑 **Authentication**
- **Complete Authentication Flow** - Login, signup, logout, and password reset
- **JWT Token Support** - Secure token-based authentication
- **AuthMate Integration** - Ready-to-use AuthMate API integration
- **Password Validation** - Strong password requirements with real-time feedback
- **Form Validation** - Comprehensive client-side validation
- **Error Handling** - User-friendly error messages and states
- **Protected Routes** - Route-level authentication guards
- **Session Management** - Automatic token refresh and logout

### 🎨 **Design & UI**
- **Modern Design** - Clean, professional interface with consistent styling
- **Tailwind CSS** - Utility-first styling framework
- **Fully Responsive** - Optimized for desktop, tablet, and mobile
- **Loading States** - Smooth loading animations and feedback
- **Error States** - Clear error messaging and recovery options
- **Accessibility** - ARIA labels, keyboard navigation, and screen reader support
- **Mobile Navigation** - Collapsible mobile menu with smooth animations

### 🚀 **Developer Experience**
- **React Router v6** - Modern client-side routing with data loading
- **Environment Variables** - Secure API key and configuration management
- **ESLint Configuration** - Code quality enforcement and consistency
- **Git Ready** - Pre-configured .gitignore and repository structure
- **Component Architecture** - Reusable, modular, and maintainable components
- **Type Safety Ready** - Easy migration path to TypeScript

## 📁 Project Structure

```
ReactjsTemplateJS/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navigation.jsx          # Responsive navigation with auth states
│   │   └── auth/
│   │       ├── LoginForm.jsx       # Login form with validation
│   │       ├── SignupForm.jsx      # Registration form with validation
│   │       └── ForgotPasswordForm.jsx  # Password reset form
│   ├── pages/
│   │   ├── Home.jsx                # Landing page
│   │   ├── Login.jsx               # Login page wrapper
│   │   ├── Signup.jsx              # Signup page wrapper
│   │   ├── ForgotPassword.jsx      # Password reset page
│   │   ├── Profile.jsx             # Protected user profile page
│   │   └── NotFound.jsx            # 404 error page
│   ├── utils/
│   │   └── auth.js                 # Authentication utilities
│   ├── App.jsx                     # Main app component with routing
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Global styles and Tailwind imports
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── eslint.config.js                # ESLint configuration
└── README.md                       # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm**, **yarn**, or **pnpm**
- **AuthMate API account** ([Get your API key](https://authmate.xyz))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AuthMate-Dev/authmate-react-javascript-template.git
   cd ReactjsTemplateJS
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Add your AuthMate API key to `.env`:
   ```env
   VITE_AUTHMATE_API_KEY=your_authmate_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Configuration

### AuthMate Setup

1. **Sign up for AuthMate** at [authmate.xyz](https://authmate.xyz)
2. **Create a new project** in your AuthMate dashboard
3. **Copy your API key** and add it to your `.env` file
4. **Configure your project settings** (allowed origins, password policies, etc.)

### Environment Variables

Create a `.env` file in the root directory:

```env
# AuthMate Configuration (Required)
VITE_AUTHMATE_API_KEY=your_api_key_here

# Optional: Application Configuration
VITE_APP_NAME=AuthMate Template
VITE_APP_VERSION=1.0.0
VITE_APP_DESCRIPTION=React Authentication Template
```

## 📱 Available Routes

| Route | Component | Description | Protection |
|-------|-----------|-------------|------------|
| `/` | Home | Landing page with template overview | Public |
| `/login` | Login | User login form | Public only |
| `/signup` | Signup | User registration form | Public only |
| `/forgot-password` | ForgotPassword | Password reset form | Public only |
| `/profile` | Profile | User profile dashboard | Protected |
| `/*` | NotFound | 404 error page | Public |

### Route Protection

- **Public routes**: Accessible to all users
- **Public only routes**: Redirect authenticated users to profile
- **Protected routes**: Require authentication, redirect to login if not authenticated

## 🎯 Usage Examples

### Authentication Flow

```jsx
// Login Flow
1. User enters email and password
2. Client-side validation (email format, password length)
3. API call to AuthMate for authentication
4. On success: Store JWT token, redirect to profile
5. On error: Display specific error message

// Signup Flow
1. User fills registration form
2. Real-time validation (email, password strength, confirmation)
3. Terms and conditions acceptance required
4. API call to AuthMate for account creation
5. Automatic login on successful registration

// Password Reset Flow
1. User enters email address
2. Email validation
3. Password reset request sent via AuthMate
4. User receives reset link via email
5. Password update through secure link
```

### Component Usage

```jsx
// Using the Navigation component
import Navigation from './components/Navigation';

function App() {
  return (
    <div>
      <Navigation />
      {/* Your app content */}
    </div>
  );
}

// Using authentication state
import { AuthMateClient } from 'authmate';

function ProtectedComponent() {
  const isAuthenticated = AuthMateClient.isAuthenticated();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return <div>Protected content</div>;
}
```

## 🔨 Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run lint         # Run ESLint for code quality check

# Deployment
npm run build        # Create optimized production build
npm run serve        # Serve production build locally for testing
```

## 🎨 Customization

### Styling & Theming

The template uses **Tailwind CSS** for styling. Customize the appearance by:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          // Add your brand colors
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Add custom fonts
      }
    }
  }
}
```

### Branding

- **Logo**: Update in `src/components/Navigation.jsx`
- **App Name**: Modify in environment variables
- **Colors**: Customize the color scheme in Tailwind config
- **Typography**: Update font families and sizes

### Form Validation

```jsx
// Add custom validation rules
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  return {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumbers: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
  };
};
```

## 🔒 Security Features

- **Environment Variables** - Sensitive data protection
- **Input Validation** - Client and server-side validation
- **JWT Tokens** - Secure authentication with automatic refresh
- **HTTPS Ready** - Production-ready security headers
- **XSS Protection** - React's built-in protections + validation
- **CORS Handling** - Proper cross-origin configuration
- **Route Protection** - Authenticated route guards
- **Secure Storage** - Secure token storage practices

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest 2 versions | ✅ Fully Supported |
| Firefox | Latest 2 versions | ✅ Fully Supported |
| Safari | Latest 2 versions | ✅ Fully Supported |
| Edge | Latest 2 versions | ✅ Fully Supported |
| Mobile Chrome | Latest | ✅ Fully Supported |
| Mobile Safari | Latest | ✅ Fully Supported |

## 📦 Dependencies

### Core Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.8.0",
  "authmate": "^latest"
}
```

### Development Dependencies
```json
{
  "@vitejs/plugin-react": "^4.0.0",
  "vite": "^5.0.0",
  "tailwindcss": "^3.4.0",
  "eslint": "^8.0.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0"
}
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
npm run build
vercel --prod
```

### Netlify
```bash
# Build the project
npm run build

# Deploy dist/ folder to Netlify
# Or connect your Git repository for automatic deployments
```

### Docker
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Environment Variables for Production
```env
# Production environment variables
VITE_AUTHMATE_API_KEY=your_production_api_key
VITE_AUTHMATE_BASE_URL=https://api.authmate.xyz
VITE_APP_ENV=production
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Follow the coding standards** (run `npm run lint`)
4. **Write tests** for new functionality
5. **Commit your changes** (`git commit -m 'Add amazing feature'`)
6. **Push to the branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

### Development Guidelines
- Use semantic commit messages
- Follow the existing code style
- Add JSDoc comments for new functions
- Update documentation for new features

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Resources

- **📚 Documentation**: [AuthMate Docs](https://docs.authmate.xyz)
- **🐛 Bug Reports**: [GitHub Issues](https://github.com/AuthMate-Dev/authmate-react-javascript-template/issues)
- **💬 Community**: [Discord Server](https://discord.gg/authmate)
- **📧 Email Support**: support@authmate.xyz
- **🎥 Video Tutorials**: [YouTube Channel](https://youtube.com/@authmate)

## 🔮 Roadmap

### Current Version (v1.0)
- ✅ Basic authentication (login, signup, logout)
- ✅ Responsive design
- ✅ Form validation
- ✅ Protected routes

### Upcoming Features (v1.1)
- [ ] **Email verification** - Verify user emails during signup
- [ ] **Password reset** - Complete forgot password flow
- [ ] **Remember me** - Persistent login sessions
- [ ] **Account settings** - User profile management

### Future Enhancements (v2.0)
- [ ] **Social login** - Google, GitHub, Apple integration
- [ ] **Two-factor authentication** - TOTP and SMS support
- [ ] **Dark mode** - Theme switching capability
- [ ] **Internationalization** - Multi-language support
- [ ] **Advanced analytics** - User behavior tracking
- [ ] **Role-based access** - User permissions system

## 💡 Best Practices & Tips

### Security
- ✅ **Never commit API keys** - Use environment variables
- ✅ **Validate all inputs** - Client and server-side validation
- ✅ **Use HTTPS in production** - Secure data transmission
- ✅ **Implement rate limiting** - Prevent brute force attacks
- ✅ **Regular security audits** - Keep dependencies updated

### Performance
- ✅ **Code splitting** - Load components on demand
- ✅ **Image optimization** - Compress and serve appropriate formats
- ✅ **Bundle analysis** - Monitor and optimize bundle size
- ✅ **Caching strategies** - Implement proper caching headers

### Development
- ✅ **Use TypeScript** - For better type safety (migration guide available)
- ✅ **Write tests** - Unit and integration tests
- ✅ **Monitor errors** - Use error tracking services
- ✅ **Performance monitoring** - Track core web vitals

---

**Built with ❤️ by the AuthMate Team**

*Ready to build something amazing? Start with AuthMate and focus on what matters most - your application logic.*

**🚀 [Get Started Now](https://authmate.xyz) | 📖 [View Documentation](https://docs.authmate.xyz) | 💬 [Join Community](https://discord.gg/authmate)**
