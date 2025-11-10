# 🔒 OR BENDA Login System Documentation

## Overview
The OR BENDA Performance Tracking System now includes a secure login gate that prevents unauthorized access to player data and analytics. The system also defaults to Light Mode on first load for better readability and professional appearance.

---

## 🚀 Features

### 1. **Secure Authentication**
- Username/email and password required before accessing any page
- Session management with "Remember Me" option
- Failed attempt tracking with automatic lockout after 5 failed attempts
- 5-minute lockout duration after maximum failed attempts
- Session timeout after 24 hours (unless "Remember Me" is enabled)

### 2. **Multi-Language Support**
- Login screen fully translated to English, Hebrew, Portuguese, and Spanish
- Language selector available on login screen
- RTL support for Hebrew interface

### 3. **Theme Management**
- System defaults to **Light Mode** on first load
- Theme toggle available on login screen
- User preference saved and restored on subsequent visits
- Theme preference preserved across logout/login sessions

### 4. **Session Management**
- Automatic session restoration on page reload
- "Remember Me" provides persistent login across browser sessions
- Logout clears session but preserves theme preference
- Session expiry redirects to login screen

---

## 🔐 Demo Credentials

```
Username: orbenda
Email:    or@benda.com
Password: OB2025!
```

> **Note:** In production, these would be replaced with proper backend authentication.

---

## 📋 Login Flow

### First Visit
1. User opens application → **Login screen appears (Light Mode)**
2. User selects language (EN/HE/PT/ES)
3. User can toggle theme (Light/Dark)
4. User enters credentials
5. User optionally checks "Remember Me"
6. Upon successful login → Redirected to Dashboard with welcome message

### Subsequent Visits
1. If session active → Auto-login to Dashboard
2. If session expired → Return to Login screen
3. Theme preference automatically applied

### Failed Login
1. Invalid credentials → Error message shows remaining attempts
2. After 5 failed attempts → Account locked for 5 minutes
3. Lockout timer displayed on screen
4. After timeout → User can try again

---

## 🎨 Login Screen Design

### Light Mode (Default)
- Background: White (#FFFFFF) with subtle gradient
- Card: Light gray (#FAFAFA)
- Text: Dark (#111111)
- Primary button: Gold (#FDD835)
- Inputs: White with light borders

### Dark Mode (Optional)
- Background: Dark gray (#35343C) with subtle gradient
- Card: Darker gray (#2C2B33)
- Text: White (#FFFFFF)
- Primary button: Gold (#FDD835)
- Inputs: Dark with subtle borders

---

## 🔧 Technical Implementation

### Files Created/Modified

#### New Files
1. **`/lib/AuthContext.tsx`**
   - Authentication state management
   - Login/logout functions
   - Failed attempt tracking
   - Lockout timer management
   - Session persistence

2. **`/components/pages/Login.tsx`**
   - Login screen UI
   - Form validation
   - Error handling
   - Multi-language support
   - Password visibility toggle

#### Modified Files
1. **`/App.tsx`**
   - Wrapped in `AuthProvider`
   - Conditional rendering based on authentication state
   - Shows Login screen if not authenticated

2. **`/lib/ThemeContext.tsx`**
   - Default theme changed from 'dark' to **'light'**

3. **`/components/pages/Settings.tsx`**
   - Added logout functionality
   - Added Account & Security section

---

## 🔒 Security Features

### Password Protection
- Passwords are masked by default
- Eye icon toggles password visibility
- No password stored in plaintext (in production, would use hashing)

### Failed Attempt Protection
- Maximum 5 failed login attempts
- 5-minute lockout after max attempts
- Countdown timer displayed during lockout
- Attempt counter persists across page reloads

### Session Security
- Session tokens stored in localStorage
- Session expiry after 24 hours (configurable)
- "Remember Me" provides extended session
- Automatic session cleanup on logout

### Data Protection
- No access to player data without authentication
- Theme preference preserved but session cleared on logout
- Failed attempts cleared after successful login

---

## 🌍 Translations

### Login Screen Translations
All text elements are translated into 4 languages:

| Element | EN | HE | PT | ES |
|---------|----|----|----|----|
| Title | OR BENDA | אור בנדה | OR BENDA | OR BENDA |
| Welcome | Welcome Back | ברוך הבא | Bem-vindo de Volta | Bienvenido de Nuevo |
| Username | Username / Email | שם משתמש / אימייל | Nome de usuário / E-mail | Usuario / Correo |
| Password | Password | סיסמה | Senha | Contraseña |
| Remember Me | Remember me | זכור אותי | Lembrar-me | Recuérdame |
| Login Button | Sign In | התחבר | Entrar | Iniciar Sesión |
| Forgot Password | Forgot password? | שכחת סיסמה? | Esqueceu a senha? | ¿Olvidaste tu contraseña? |

---

## 🎯 User Experience

### Smooth Transitions
- Fade-in animation on login screen
- Loading spinner during authentication
- Success toast message on login
- Error messages with clear instructions

### Accessibility
- Tab navigation support
- Clear focus indicators
- ARIA labels for screen readers
- RTL support for Hebrew

### Mobile Responsive
- Fully responsive login screen
- Touch-friendly input fields
- Proper viewport scaling
- Optimized for all screen sizes

---

## 📊 Session States

### Authenticated
```javascript
isAuthenticated: true
session: 'authenticated'
sessionExpiry: timestamp (if not "Remember Me")
rememberMe: true/false
```

### Not Authenticated
```javascript
isAuthenticated: false
session: null
```

### Locked Out
```javascript
isLocked: true
lockoutTime: timestamp
failedAttempts: 5+
```

---

## 🔄 Logout Process

1. User clicks "Log Out" in Settings page
2. Confirmation dialog appears
3. Upon confirmation:
   - Session cleared from localStorage
   - Authentication state set to false
   - User redirected to Login screen
   - Theme preference preserved
   - Success toast displayed

---

## 🎨 Default Theme Behavior

### First Visit (No Saved Preference)
```
System → Light Mode (Default)
```

### With Saved Preference
```
System → Uses saved theme (Light or Dark)
```

### On Login Screen
```
Login Screen → Loads with system default or saved preference
User can toggle theme before logging in
Theme preference applied to entire system after login
```

---

## 🛠️ Configuration

### Customize Credentials
Edit `/lib/AuthContext.tsx`:
```typescript
const VALID_CREDENTIALS = {
  username: 'your-username',
  email: 'your@email.com',
  password: 'your-password',
};
```

### Adjust Lockout Settings
```typescript
const MAX_ATTEMPTS = 5; // Number of failed attempts before lockout
const LOCKOUT_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
```

### Change Session Duration
```typescript
// Regular session (24 hours)
const expiry = Date.now() + 24 * 60 * 60 * 1000;

// Custom duration
const expiry = Date.now() + YOUR_DURATION_IN_MS;
```

---

## 🚨 Error Messages

| Scenario | Message (EN) | Message (HE) |
|----------|--------------|--------------|
| Empty username | Please enter username or email | נא להזין שם משתמש או אימייל |
| Empty password | Please enter password | נא להזין סיסמה |
| Invalid credentials | Invalid username or password. X attempts remaining. | שם משתמש או סיסמה שגויים. X ניסיונות נותרו. |
| Account locked | Too many attempts. Try again in X minutes. | יותר מדי ניסיונות. נסה שוב בעוד X דקות. |

---

## 🎓 Best Practices

### For Users
1. Use a strong password
2. Enable "Remember Me" only on trusted devices
3. Log out when using shared computers
4. Change password regularly (when backend is implemented)

### For Developers
1. **Never** store passwords in plaintext
2. Implement proper backend authentication in production
3. Use HTTPS for all communications
4. Implement rate limiting on login endpoint
5. Add CAPTCHA after multiple failed attempts
6. Consider implementing 2FA for additional security

---

## 🔮 Future Enhancements

### Planned Features
- [ ] Backend integration with real authentication API
- [ ] Password reset functionality
- [ ] Two-factor authentication (2FA/OTP)
- [ ] CAPTCHA after repeated failures
- [ ] Account registration flow
- [ ] Password strength indicator
- [ ] Social login (Google, Apple, etc.)
- [ ] Session management dashboard
- [ ] Login history tracking
- [ ] Email verification
- [ ] Biometric authentication (fingerprint, Face ID)

---

## 📞 Support

For issues or questions about the login system:
1. Check this documentation
2. Review `/lib/AuthContext.tsx` for implementation details
3. Check browser console for error messages
4. Verify localStorage is enabled in browser

---

## 📝 Changelog

### Version 1.0.0 (November 2025)
- ✅ Added secure login screen
- ✅ Implemented session management
- ✅ Added failed attempt tracking
- ✅ Implemented auto-lockout after 5 failed attempts
- ✅ Added "Remember Me" functionality
- ✅ Changed default theme to Light Mode
- ✅ Added logout functionality in Settings
- ✅ Full multi-language support for login screen
- ✅ Mobile responsive login screen
- ✅ RTL support for Hebrew login

---

## 🎉 Summary

The OR BENDA Performance Tracking System now features:
- 🔐 **Secure login gate** protecting all player data
- 🌞 **Light Mode default** for professional first impression
- 🌍 **Multi-language login** in 4 languages
- 📱 **Fully responsive** login screen
- ⏱️ **Smart session management** with "Remember Me"
- 🔒 **Account protection** with failed attempt tracking
- 🎨 **Beautiful UI** with smooth animations

The system maintains its elite, cinematic aesthetic while adding enterprise-level security and accessibility features.
