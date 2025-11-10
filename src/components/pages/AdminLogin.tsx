import React, { useState, useEffect } from 'react';
import { useAuth } from '../../lib/AuthContext';
import { useLanguage } from '../../lib/LanguageContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Eye, EyeOff, Lock, User, AlertCircle, Shield, ArrowLeft } from 'lucide-react';
import { LanguageSelector } from '../LanguageSelector';
import { ThemeToggle } from '../ThemeToggle';
import { toast } from 'sonner@2.0.3';

interface AdminLoginProps {
  onBackToLogin: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onBackToLogin }) => {
  const { adminLogin, adminFailedAttempts, adminIsLocked, adminLockoutTime } = useAuth();
  const { t, isRTL } = useLanguage();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [lockoutTimer, setLockoutTimer] = useState<string>('');

  // Update lockout timer display
  useEffect(() => {
    if (adminIsLocked && adminLockoutTime) {
      const updateTimer = () => {
        const remaining = adminLockoutTime - Date.now();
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
  }, [adminIsLocked, adminLockoutTime]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!username.trim()) {
      setError(isRTL ? 'נא להזין שם משתמש' : 'Please enter username');
      return;
    }

    if (!password) {
      setError(isRTL ? 'נא להזין סיסמה' : 'Please enter password');
      return;
    }

    if (adminIsLocked) {
      setError(
        isRTL
          ? `יותר מדי ניסיונות. נסה שוב בעוד ${lockoutTimer}`
          : `Too many attempts. Try again in ${lockoutTimer}`
      );
      return;
    }

    setIsLoading(true);

    try {
      const success = await adminLogin(username, password, false);

      if (success) {
        toast.success(
          isRTL ? 'ברוך הבא, מנהל המערכת' : 'Welcome, System Administrator',
          {
            icon: <Shield className="w-5 h-5 text-green-500" />,
          }
        );
        // Navigation handled by App.tsx
      } else {
        const remainingAttempts = 5 - (adminFailedAttempts + 1);
        
        if (remainingAttempts > 0) {
          setError(
            isRTL
              ? `גישה לא מורשית. ${remainingAttempts} ניסיונות נותרו.`
              : `Unauthorized access. ${remainingAttempts} attempts remaining.`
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
      en: 'ADMIN ACCESS',
      he: 'גישת מנהל',
      pt: 'ACESSO ADMIN',
      es: 'ACCESO ADMIN',
    },
    subtitle: {
      en: 'Restricted Area - Authorized Personnel Only',
      he: 'אזור מוגבל - מורשים בלבד',
      pt: 'Área Restrita - Somente Pessoal Autorizado',
      es: 'Área Restringida - Solo Personal Autorizado',
    },
    welcomeBack: {
      en: 'System Administrator Login',
      he: 'התחברות מנהל מערכת',
      pt: 'Login do Administrador do Sistema',
      es: 'Inicio de Sesión del Administrador del Sistema',
    },
    loginPrompt: {
      en: 'Access user management and system settings',
      he: 'גישה לניהול משתמשים והגדרות מערכת',
      pt: 'Acesso ao gerenciamento de usuários e configurações do sistema',
      es: 'Acceso a la gestión de usuarios y configuración del sistema',
    },
    usernameLabel: {
      en: 'Admin Username',
      he: 'שם משתמש מנהל',
      pt: 'Nome de Usuário Admin',
      es: 'Usuario Admin',
    },
    usernamePlaceholder: {
      en: 'Enter admin username',
      he: 'הזן שם משתמש מנהל',
      pt: 'Digite o nome de usuário admin',
      es: 'Ingresa el usuario admin',
    },
    passwordLabel: {
      en: 'Admin Password',
      he: 'סיסמת מנהל',
      pt: 'Senha Admin',
      es: 'Contraseña Admin',
    },
    passwordPlaceholder: {
      en: 'Enter admin password',
      he: 'הזן סיסמת מנהל',
      pt: 'Digite a senha admin',
      es: 'Ingresa la contraseña admin',
    },
    loginButton: {
      en: 'Log in as Admin',
      he: 'התחבר כמנהל',
      pt: 'Entrar como Admin',
      es: 'Iniciar Sesión como Admin',
    },
    backToLogin: {
      en: 'Back to Main Login',
      he: 'חזרה למסך ההתחברות הראשי',
      pt: 'Voltar para Login Principal',
      es: 'Volver al Login Principal',
    },
    securityNotice: {
      en: 'This area is monitored. Unauthorized access attempts will be logged.',
      he: 'אזור זה מנוטר. ניסיונות גישה לא מורשים יתועדו.',
      pt: 'Esta área é monitorada. Tentativas de acesso não autorizadas serão registradas.',
      es: 'Esta área está monitoreada. Los intentos de acceso no autorizados se registrarán.',
    },
  };

  const lang = isRTL ? 'he' : t.languageToggle.includes('Português') ? 'pt' : t.languageToggle.includes('Español') ? 'es' : 'en';

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFF8E1] via-[#FFF9E6] to-[#FFECB3] transition-colors duration-300 p-4"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Top Controls */}
      <div className="fixed top-4 right-4 flex items-center gap-2 z-50">
        <LanguageSelector />
      </div>

      {/* Back Button */}
      <Button
        onClick={onBackToLogin}
        variant="ghost"
        className={`fixed top-4 ${isRTL ? 'right-auto left-4' : 'left-4'} z-50 text-[#1A1A1A] hover:bg-[#FDD835]/20`}
      >
        <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
        <span className="ml-2">{translations.backToLogin[lang]}</span>
      </Button>

      {/* Admin Login Card */}
      <Card className="w-full max-w-md bg-white border-[#FDD835]/30 rounded-[20px] shadow-2xl overflow-hidden animate-fade-in">
        {/* Header with gold gradient */}
        <div className="bg-gradient-to-r from-[#FDD835] to-[#FBC02D] p-8 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white flex items-center justify-center shadow-lg border-4 border-white/40">
            <Shield className="w-10 h-10 text-[#FDD835]" />
          </div>
          <h1 className="text-3xl font-bold text-[#1A1A1A] mb-1">
            {translations.title[lang]}
          </h1>
          <p className="text-sm text-[#1A1A1A]/80 font-medium">
            {translations.subtitle[lang]}
          </p>
        </div>

        {/* Form */}
        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-[#1A1A1A] mb-2">
              {translations.welcomeBack[lang]}
            </h2>
            <p className="text-sm text-[#666]">
              {translations.loginPrompt[lang]}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Lockout Warning */}
          {adminIsLocked && (
            <div className="mb-4 p-4 bg-orange-50 border border-orange-200 rounded-xl text-center animate-fade-in">
              <Lock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-orange-700">
                {isRTL ? 'גישה נעולה' : 'Access Locked'}
              </p>
              <p className="text-xs text-[#666] mt-1">
                {isRTL ? `זמן נותר: ${lockoutTimer}` : `Time remaining: ${lockoutTimer}`}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="admin-username" className="text-[#1A1A1A]">
                {translations.usernameLabel[lang]}
              </Label>
              <div className="relative">
                <User
                  className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-[#666]`}
                />
                <Input
                  id="admin-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={translations.usernamePlaceholder[lang]}
                  className={`${isRTL ? 'pr-10' : 'pl-10'} bg-white border-[#E0E0E0] text-[#1A1A1A] h-12 focus:border-[#FDD835] focus:ring-[#FDD835]`}
                  disabled={isLoading || adminIsLocked}
                  dir="ltr"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="admin-password" className="text-[#1A1A1A]">
                {translations.passwordLabel[lang]}
              </Label>
              <div className="relative">
                <Lock
                  className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-[#666]`}
                />
                <Input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={translations.passwordPlaceholder[lang]}
                  className={`${isRTL ? 'pr-10 pl-10' : 'pl-10 pr-10'} bg-white border-[#E0E0E0] text-[#1A1A1A] h-12 focus:border-[#FDD835] focus:ring-[#FDD835]`}
                  disabled={isLoading || adminIsLocked}
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute ${isRTL ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-[#666] hover:text-[#1A1A1A] transition-colors`}
                  disabled={isLoading || adminIsLocked}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-[#FDD835] text-[#1A1A1A] hover:bg-[#FBC02D] font-semibold text-base mt-6"
              disabled={isLoading || adminIsLocked}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>{isRTL ? 'מתחבר...' : 'Signing in...'}</span>
                </div>
              ) : (
                <>
                  <Shield className="w-5 h-5 mr-2" />
                  {translations.loginButton[lang]}
                </>
              )}
            </Button>
          </form>

          {/* Security Notice */}
          <div className="mt-6 p-3 bg-[#FFF8E1] border border-[#FDD835]/30 rounded-xl text-center">
            <p className="text-xs text-[#666]">
              {translations.securityNotice[lang]}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
