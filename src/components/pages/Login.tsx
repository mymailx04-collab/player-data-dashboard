import React, { useState, useEffect } from 'react';
import { useAuth } from '../../lib/AuthContext';
import { useLanguage } from '../../lib/LanguageContext';
import { useTheme } from '../../lib/ThemeContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Card } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Eye, EyeOff, Lock, User, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { LanguageSelector } from '../LanguageSelector';
import { ThemeToggle } from '../ThemeToggle';
import { toast } from 'sonner@2.0.3';

interface LoginProps {
  onSwitchToRegister: () => void;
  onSwitchToAdmin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onSwitchToRegister, onSwitchToAdmin }) => {
  const { login, failedAttempts, isLocked, lockoutTime } = useAuth();
  const { t, isRTL } = useLanguage();
  const { theme } = useTheme();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [lockoutTimer, setLockoutTimer] = useState<string>('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Update lockout timer display
  useEffect(() => {
    if (isLocked && lockoutTime) {
      const updateTimer = () => {
        const remaining = lockoutTime - Date.now();
        if (remaining > 0) {
          const minutes = Math.floor(remaining / 60000);
          const seconds = Math.floor((remaining % 60000) / 1000);
          setLockoutTimer(`${minutes}:${seconds.toString().padStart(2, '0')}`);
        } else {
          setLockoutTimer('');
        }
      };

      updateTimer();
      const interval = setInterval(updateTimer, 1000);
      return () => clearInterval(interval);
    }
  }, [isLocked, lockoutTime]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!username.trim()) {
      setError(isRTL ? 'נא להזין שם משתמש או אימייל' : 'Please enter username or email');
      return;
    }

    if (!password) {
      setError(isRTL ? 'נא להזין סיסמה' : 'Please enter password');
      return;
    }

    if (isLocked) {
      setError(
        isRTL
          ? `יותר מדי ניסיונות. נסה שוב בעוד ${lockoutTimer}`
          : `Too many attempts. Try again in ${lockoutTimer}`
      );
      return;
    }

    setIsLoading(true);

    try {
      const success = await login(username, password, rememberMe);

      if (success) {
        toast.success(
          isRTL ? `ברוך הבא, ${username}` : `Welcome back, ${username}`,
          {
            icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
          }
        );
        // Navigation handled by App.tsx
      } else {
        const remainingAttempts = 5 - (failedAttempts + 1);
        
        if (remainingAttempts > 0) {
          setError(
            isRTL
              ? `פרטים שגויים או חשבון לא מאושר. ${remainingAttempts} ניסיונות נותרו.`
              : `Invalid credentials or account not approved. ${remainingAttempts} attempts remaining.`
          );
        } else {
          setError(
            isRTL
              ? 'יותר מדי ניסיונות. נסה שוב בעוד 5 דקות.'
              : 'Too many attempts. Try again in 5 minutes.'
          );
        }
      }
    } catch (err) {
      setError(
        isRTL
          ? 'אירעה שגיאה. נסה שוב מאוחר יותר.'
          : 'An error occurred. Please try again later.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const translations = {
    title: {
      en: 'OR BENDA',
      he: 'אור בנדה',
      pt: 'OR BENDA',
      es: 'OR BENDA',
    },
    subtitle: {
      en: 'Performance Tracking System',
      he: 'מערכת מעקב ביצועים',
      pt: 'Sistema de Rastreamento de Desempenho',
      es: 'Sistema de Seguimiento de Rendimiento',
    },
    welcome: {
      en: 'Welcome Back',
      he: 'ברוך הבא',
      pt: 'Bem-vindo de Volta',
      es: 'Bienvenido de Nuevo',
    },
    loginPrompt: {
      en: 'Sign in to access your dashboard',
      he: 'התחבר כדי לגשת ללוח הבקרה שלך',
      pt: 'Entre para acessar seu painel',
      es: 'Inicia sesión para acceder a tu panel',
    },
    usernameLabel: {
      en: 'Username / Email',
      he: 'שם משתמש / אימייל',
      pt: 'Nome de usuário / E-mail',
      es: 'Usuario / Correo',
    },
    usernamePlaceholder: {
      en: 'Enter your username or email',
      he: 'הזן שם משתמש או אימייל',
      pt: 'Digite seu nome de usuário ou e-mail',
      es: 'Ingresa tu usuario o correo',
    },
    passwordLabel: {
      en: 'Password',
      he: 'סיסמה',
      pt: 'Senha',
      es: 'Contraseña',
    },
    passwordPlaceholder: {
      en: 'Enter your password',
      he: 'הזן סיסמה',
      pt: 'Digite sua senha',
      es: 'Ingresa tu contraseña',
    },
    rememberMe: {
      en: 'Remember me',
      he: 'זכור אותי',
      pt: 'Lembrar-me',
      es: 'Recuérdame',
    },
    loginButton: {
      en: 'Sign In',
      he: 'התחבר',
      pt: 'Entrar',
      es: 'Iniciar Sesión',
    },
    forgotPassword: {
      en: 'Forgot password?',
      he: 'שכחת סיסמה?',
      pt: 'Esqueceu a senha?',
      es: '¿Olvidaste tu contraseña?',
    },
    footer: {
      en: '© OR BENDA Performance System 2025',
      he: '© מערכת ביצועים OR BENDA 2025',
      pt: '© Sistema de Desempenho OR BENDA 2025',
      es: '© Sistema de Rendimiento OR BENDA 2025',
    },
    noAccount: {
      en: "Don't have an account?",
      he: 'אין לך חשבון?',
      pt: 'Não tem uma conta?',
      es: '¿No tienes una cuenta?',
    },
    signUp: {
      en: 'Sign Up',
      he: 'הירשם',
      pt: 'Cadastrar',
      es: 'Registrarse',
    },
    adminAccess: {
      en: 'Admin Access',
      he: 'גישת מנהל',
      pt: 'Acesso Admin',
      es: 'Acceso Admin',
    },
  };

  const lang = isRTL ? 'he' : t.languageToggle.includes('Português') ? 'pt' : t.languageToggle.includes('Español') ? 'es' : 'en';

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/20 transition-colors duration-300 p-4"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Top Controls */}
      <div className="fixed top-4 right-4 flex items-center gap-2 z-50">
        <ThemeToggle />
        <LanguageSelector />
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-md bg-card border-border rounded-[20px] shadow-2xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.8)] overflow-hidden animate-fade-in">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-primary/90 to-accent/80 p-8 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white dark:bg-[#2C2B33] flex items-center justify-center shadow-lg border-2 border-white/20">
            <span className="text-3xl font-bold text-primary dark:text-primary">OB</span>
          </div>
          <h1 className="text-3xl font-bold text-[#1A1A1A] mb-1">
            {translations.title[lang]}
          </h1>
          <p className="text-sm text-[#1A1A1A]/80">
            {translations.subtitle[lang]}
          </p>
        </div>

        {/* Form */}
        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              {translations.welcome[lang]}
            </h2>
            <p className="text-sm text-muted-foreground">
              {translations.loginPrompt[lang]}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-2 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* Lockout Warning */}
          {isLocked && (
            <div className="mb-4 p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl text-center animate-fade-in">
              <Lock className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                {isRTL ? 'חשבון נעול' : 'Account Locked'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {isRTL ? `זמן נותר: ${lockoutTimer}` : `Time remaining: ${lockoutTimer}`}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-foreground">
                {translations.usernameLabel[lang]}
              </Label>
              <div className="relative">
                <User
                  className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`}
                />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={translations.usernamePlaceholder[lang]}
                  className={`${isRTL ? 'pr-10' : 'pl-10'} bg-input border-border text-foreground h-12`}
                  disabled={isLoading || isLocked}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                {translations.passwordLabel[lang]}
              </Label>
              <div className="relative">
                <Lock
                  className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`}
                />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={translations.passwordPlaceholder[lang]}
                  className={`${isRTL ? 'pr-10 pl-10' : 'pl-10 pr-10'} bg-input border-border text-foreground h-12`}
                  disabled={isLoading || isLocked}
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute ${isRTL ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors`}
                  disabled={isLoading || isLocked}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  disabled={isLoading || isLocked}
                />
                <Label
                  htmlFor="remember"
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  {translations.rememberMe[lang]}
                </Label>
              </div>
              <Button
                type="button"
                variant="link"
                onClick={() => setShowForgotPassword(true)}
                className="text-sm text-primary hover:text-primary/80 p-0 h-auto"
                disabled={isLoading || isLocked}
              >
                {translations.forgotPassword[lang]}
              </Button>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-gold-hover font-semibold text-base"
              disabled={isLoading || isLocked}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>{isRTL ? 'מתחבר...' : 'Signing in...'}</span>
                </div>
              ) : (
                translations.loginButton[lang]
              )}
            </Button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              {translations.noAccount[lang]}{' '}
              <Button
                type="button"
                variant="link"
                onClick={onSwitchToRegister}
                className="text-primary hover:text-primary/80 p-0 h-auto"
                disabled={isLoading || isLocked}
              >
                {translations.signUp[lang]}
              </Button>
            </p>
          </div>

          {/* Admin Access Link */}
          <div className="mt-2 text-center">
            <Button
              type="button"
              variant="link"
              onClick={onSwitchToAdmin}
              className="text-xs text-muted-foreground hover:text-primary p-0 h-auto"
              disabled={isLoading || isLocked}
            >
              🔒 {translations.adminAccess[lang]}
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 pb-6 text-center">
          <p className="text-xs text-muted-foreground">
            {translations.footer[lang]}
          </p>
        </div>
      </Card>

      {/* Forgot Password Dialog */}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Info className="w-5 h-5 text-primary" />
              {translations.forgotPassword[lang]}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {isRTL 
                ? 'פיצ\'ר איפוס סיסמה יהיה זמין בקרוב. כרגע, אנא צור קשר עם מנהל המערכת.'
                : lang === 'pt'
                ? 'O recurso de redefinição de senha estará disponível em breve. Por favor, entre em contato com o administrador do sistema.'
                : lang === 'es'
                ? 'La función de restablecimiento de contraseña estará disponible pronto. Por favor, contacte al administrador del sistema.'
                : 'Password reset feature will be available soon. Please contact the system administrator.'
              }
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Button
              onClick={() => setShowForgotPassword(false)}
              className="w-full bg-primary text-primary-foreground hover:bg-gold-hover"
            >
              {isRTL ? 'סגור' : lang === 'pt' ? 'Fechar' : lang === 'es' ? 'Cerrar' : 'Close'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
