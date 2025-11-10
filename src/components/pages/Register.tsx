import React, { useState } from 'react';
import { useAuth } from '../../lib/AuthContext';
import { useLanguage } from '../../lib/LanguageContext';
import { useTheme } from '../../lib/ThemeContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Eye, EyeOff, Lock, User, Mail, AlertCircle, CheckCircle2, Check, X, ArrowLeft } from 'lucide-react';
import { LanguageSelector } from '../LanguageSelector';
import { ThemeToggle } from '../ThemeToggle';
import { toast } from 'sonner@2.0.3';

interface RegisterProps {
  onSwitchToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onSwitchToLogin }) => {
  const { register, checkUsernameExists, checkEmailExists } = useAuth();
  const { t, isRTL } = useLanguage();
  const { theme } = useTheme();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Password validation checks
  const passwordChecks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const isPasswordStrong = Object.values(passwordChecks).every((check) => check);

  // Username validation
  const validateUsername = (value: string): string => {
    if (!value.trim()) {
      return isRTL ? 'נא להזין שם משתמש' : 'Please enter a username';
    }
    if (value.length < 3) {
      return isRTL ? 'שם משתמש חייב להכיל לפחות 3 תווים' : 'Username must be at least 3 characters';
    }
    if (value.length > 20) {
      return isRTL ? 'שם משתמש חייב להכיל עד 20 תווים' : 'Username must be at most 20 characters';
    }
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      return isRTL
        ? 'שם משתמש יכול להכיל רק אותיות, מספרים ו-_'
        : 'Username can only contain letters, numbers, and underscore';
    }
    if (checkUsernameExists(value)) {
      return isRTL ? 'שם משתמש זה כבר קיים' : 'This username is already taken';
    }
    return '';
  };

  // Email validation
  const validateEmail = (value: string): string => {
    if (!value.trim()) {
      return isRTL ? 'נא להזין אימייל' : 'Please enter an email';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return isRTL ? 'אימייל לא תקין' : 'Invalid email format';
    }
    if (checkEmailExists(value)) {
      return isRTL ? 'אימייל זה כבר רשום' : 'This email is already registered';
    }
    return '';
  };

  // Password validation
  const validatePassword = (value: string): string => {
    if (!value) {
      return isRTL ? 'נא להזין סיסמה' : 'Please enter a password';
    }
    if (!isPasswordStrong) {
      return isRTL ? 'הסיסמה לא עומדת בכל הדרישות' : 'Password does not meet all requirements';
    }
    return '';
  };

  // Confirm password validation
  const validateConfirmPassword = (value: string): string => {
    if (!value) {
      return isRTL ? 'נא לאמת את הסיסמה' : 'Please confirm your password';
    }
    if (value !== password) {
      return isRTL ? 'הסיסמאות אינן תואמות' : 'Passwords do not match';
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const usernameError = validateUsername(username);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const confirmPasswordError = validateConfirmPassword(confirmPassword);

    setErrors({
      username: usernameError,
      email: emailError,
      password: passwordError,
      confirmPassword: confirmPasswordError,
    });

    if (usernameError || emailError || passwordError || confirmPasswordError) {
      return;
    }

    setIsLoading(true);

    try {
      const result = await register(username, email, password);

      if (result.success) {
        toast.success(
          isRTL
            ? 'החשבון נוצר בהצלחה! ממתין לאישור מנהל המערכת'
            : 'Account created successfully! Awaiting admin approval',
          {
            icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
            duration: 5000,
          }
        );
        // Switch to login page
        setTimeout(() => {
          onSwitchToLogin();
        }, 2000);
      } else {
        if (result.error === 'username_exists') {
          setErrors((prev) => ({
            ...prev,
            username: isRTL ? 'שם משתמש זה כבר קיים' : 'This username is already taken',
          }));
        } else if (result.error === 'email_exists') {
          setErrors((prev) => ({
            ...prev,
            email: isRTL ? 'אימייל זה כבר רשום' : 'This email is already registered',
          }));
        }
      }
    } catch (err) {
      toast.error(
        isRTL ? 'אירעה שגיאה. נסה שוב מאוחר יותר.' : 'An error occurred. Please try again later.'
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
    createAccount: {
      en: 'Create Account',
      he: 'צור חשבון',
      pt: 'Criar Conta',
      es: 'Crear Cuenta',
    },
    registerPrompt: {
      en: 'Sign up to start tracking your performance',
      he: 'הירשם כדי להתחיל לעקוב אחר הביצועים שלך',
      pt: 'Cadastre-se para começar a rastrear seu desempenho',
      es: 'Regístrate para comenzar a rastrear tu rendimiento',
    },
    usernameLabel: {
      en: 'Username',
      he: 'שם משתמש',
      pt: 'Nome de usuário',
      es: 'Usuario',
    },
    usernamePlaceholder: {
      en: 'Choose a username',
      he: 'בחר שם משתמש',
      pt: 'Escolha um nome de usuário',
      es: 'Elige un usuario',
    },
    emailLabel: {
      en: 'Email',
      he: 'אימייל',
      pt: 'E-mail',
      es: 'Correo',
    },
    emailPlaceholder: {
      en: 'Enter your email',
      he: 'הזן אימייל',
      pt: 'Digite seu e-mail',
      es: 'Ingresa tu correo',
    },
    passwordLabel: {
      en: 'Password',
      he: 'סיסמה',
      pt: 'Senha',
      es: 'Contraseña',
    },
    passwordPlaceholder: {
      en: 'Create a strong password',
      he: 'צור סיסמה חזקה',
      pt: 'Crie uma senha forte',
      es: 'Crea una contraseña fuerte',
    },
    confirmPasswordLabel: {
      en: 'Confirm Password',
      he: 'אמת סיסמה',
      pt: 'Confirmar Senha',
      es: 'Confirmar Contraseña',
    },
    confirmPasswordPlaceholder: {
      en: 'Re-enter your password',
      he: 'הזן שוב את הסיסמה',
      pt: 'Digite sua senha novamente',
      es: 'Vuelve a ingresar tu contraseña',
    },
    passwordRequirements: {
      en: 'Password Requirements:',
      he: 'דרישות סיסמה:',
      pt: 'Requisitos da Senha:',
      es: 'Requisitos de Contraseña:',
    },
    requirement8Chars: {
      en: 'At least 8 characters',
      he: 'לפחות 8 תווים',
      pt: 'Pelo menos 8 caracteres',
      es: 'Al menos 8 caracteres',
    },
    requirementUppercase: {
      en: 'One uppercase letter',
      he: 'אות גדולה אחת',
      pt: 'Uma letra maiúscula',
      es: 'Una letra mayúscula',
    },
    requirementLowercase: {
      en: 'One lowercase letter',
      he: 'אות קטנה אחת',
      pt: 'Uma letra minúscula',
      es: 'Una letra minúscula',
    },
    requirementNumber: {
      en: 'One number',
      he: 'מספר אחד',
      pt: 'Um número',
      es: 'Un número',
    },
    requirementSpecial: {
      en: 'One special character',
      he: 'תו מיוחד אחד',
      pt: 'Um caractere especial',
      es: 'Un carácter especial',
    },
    registerButton: {
      en: 'Create Account',
      he: 'צור חשבון',
      pt: 'Criar Conta',
      es: 'Crear Cuenta',
    },
    alreadyHaveAccount: {
      en: 'Already have an account?',
      he: 'כבר יש לך חשבון?',
      pt: 'Já tem uma conta?',
      es: '¿Ya tienes una cuenta?',
    },
    signIn: {
      en: 'Sign In',
      he: 'התחבר',
      pt: 'Entrar',
      es: 'Iniciar Sesión',
    },
    backToLogin: {
      en: 'Back to Login',
      he: 'חזרה להתחברות',
      pt: 'Voltar para Login',
      es: 'Volver al Login',
    },
    approvalNotice: {
      en: 'Note: New accounts require admin approval before you can log in.',
      he: 'שים לב: חשבונות חדשים דורשים אישור מנהל לפני שתוכל להתחבר.',
      pt: 'Nota: Novas contas requerem aprovação do administrador antes de fazer login.',
      es: 'Nota: Las nuevas cuentas requieren aprobación del administrador antes de iniciar sesión.',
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

      {/* Back Button */}
      <Button
        onClick={onSwitchToLogin}
        variant="ghost"
        className={`fixed top-4 ${isRTL ? 'right-auto left-4' : 'left-4'} z-50 text-foreground hover:bg-secondary/50`}
      >
        <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
        <span className="ml-2">{translations.backToLogin[lang]}</span>
      </Button>

      {/* Register Card */}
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
              {translations.createAccount[lang]}
            </h2>
            <p className="text-sm text-muted-foreground">
              {translations.registerPrompt[lang]}
            </p>
            {/* Approval Notice */}
            <div className="mt-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl">
              <p className="text-xs text-orange-700 dark:text-orange-400 text-center">
                ℹ️ {translations.approvalNotice[lang]}
              </p>
            </div>
          </div>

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
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errors.username) {
                      setErrors((prev) => ({ ...prev, username: '' }));
                    }
                  }}
                  onBlur={() => {
                    if (username) {
                      setErrors((prev) => ({ ...prev, username: validateUsername(username) }));
                    }
                  }}
                  placeholder={translations.usernamePlaceholder[lang]}
                  className={`${isRTL ? 'pr-10' : 'pl-10'} bg-input border-border text-foreground h-12 ${
                    errors.username ? 'border-red-500' : ''
                  }`}
                  disabled={isLoading}
                  dir="ltr"
                />
              </div>
              {errors.username && (
                <div className="flex items-start gap-2 text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p className="text-xs">{errors.username}</p>
                </div>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                {translations.emailLabel[lang]}
              </Label>
              <div className="relative">
                <Mail
                  className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`}
                />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: '' }));
                    }
                  }}
                  onBlur={() => {
                    if (email) {
                      setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
                    }
                  }}
                  placeholder={translations.emailPlaceholder[lang]}
                  className={`${isRTL ? 'pr-10' : 'pl-10'} bg-input border-border text-foreground h-12 ${
                    errors.email ? 'border-red-500' : ''
                  }`}
                  disabled={isLoading}
                  dir="ltr"
                />
              </div>
              {errors.email && (
                <div className="flex items-start gap-2 text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p className="text-xs">{errors.email}</p>
                </div>
              )}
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
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: '' }));
                    }
                  }}
                  placeholder={translations.passwordPlaceholder[lang]}
                  className={`${isRTL ? 'pr-10 pl-10' : 'pl-10 pr-10'} bg-input border-border text-foreground h-12 ${
                    errors.password ? 'border-red-500' : ''
                  }`}
                  disabled={isLoading}
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute ${isRTL ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors`}
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Password Requirements */}
              {password && (
                <div className="p-3 bg-secondary/50 border border-border rounded-xl space-y-1.5">
                  <p className="text-xs font-medium text-foreground mb-2">
                    {translations.passwordRequirements[lang]}
                  </p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {passwordChecks.length ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={`text-xs ${passwordChecks.length ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                        {translations.requirement8Chars[lang]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {passwordChecks.uppercase ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={`text-xs ${passwordChecks.uppercase ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                        {translations.requirementUppercase[lang]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {passwordChecks.lowercase ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={`text-xs ${passwordChecks.lowercase ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                        {translations.requirementLowercase[lang]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {passwordChecks.number ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={`text-xs ${passwordChecks.number ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                        {translations.requirementNumber[lang]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {passwordChecks.special ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={`text-xs ${passwordChecks.special ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                        {translations.requirementSpecial[lang]}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {errors.password && (
                <div className="flex items-start gap-2 text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p className="text-xs">{errors.password}</p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-foreground">
                {translations.confirmPasswordLabel[lang]}
              </Label>
              <div className="relative">
                <Lock
                  className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground`}
                />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) {
                      setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                    }
                  }}
                  onBlur={() => {
                    if (confirmPassword) {
                      setErrors((prev) => ({
                        ...prev,
                        confirmPassword: validateConfirmPassword(confirmPassword),
                      }));
                    }
                  }}
                  placeholder={translations.confirmPasswordPlaceholder[lang]}
                  className={`${isRTL ? 'pr-10 pl-10' : 'pl-10 pr-10'} bg-input border-border text-foreground h-12 ${
                    errors.confirmPassword ? 'border-red-500' : ''
                  }`}
                  disabled={isLoading}
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className={`absolute ${isRTL ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors`}
                  disabled={isLoading}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <div className="flex items-start gap-2 text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p className="text-xs">{errors.confirmPassword}</p>
                </div>
              )}
            </div>

            {/* Register Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-gold-hover font-semibold text-base mt-6"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>{isRTL ? 'יוצר חשבון...' : 'Creating account...'}</span>
                </div>
              ) : (
                translations.registerButton[lang]
              )}
            </Button>
          </form>

          {/* Sign In Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              {translations.alreadyHaveAccount[lang]}{' '}
              <Button
                type="button"
                variant="link"
                onClick={onSwitchToLogin}
                className="text-primary hover:text-primary/80 p-0 h-auto"
                disabled={isLoading}
              >
                {translations.signIn[lang]}
              </Button>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
