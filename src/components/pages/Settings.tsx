import React from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { useAuth } from '../../lib/AuthContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { toast } from 'sonner@2.0.3';
import { Globe, Save, LogOut } from 'lucide-react';

export const Settings: React.FC = () => {
  const { t, language, setLanguage, isRTL } = useLanguage();
  const { logout } = useAuth();

  const handleSaveDefaultLanguage = () => {
    toast.success(
      isRTL 
        ? 'העדפות שפה נשמרו בהצלחה!' 
        : 'Language preferences saved successfully!'
    );
  };

  const handleLogout = () => {
    if (window.confirm(isRTL ? 'האם אתה בטוח שברצונך להתנתק?' : 'Are you sure you want to log out?')) {
      logout();
      toast.success(
        isRTL ? 'התנתקת בהצלחה' : 'Logged out successfully'
      );
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-foreground text-xl sm:text-2xl">{t.settingsTitle}</h1>

      {/* Language Settings */}
      <Card className="p-4 sm:p-6 lg:p-8 rounded-[20px] bg-card border border-border">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Globe className="w-6 h-6 text-foreground" />
            <h2 className="text-foreground">{t.languageDisplaySettings}</h2>
          </div>

          <Separator />

          <div className="space-y-6">
            <div className="space-y-4">
              <Label className="text-foreground">
                {isRTL ? 'בחירת שפה' : 'Language Selection'}
              </Label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <button
                  onClick={() => setLanguage('en')}
                  className={`p-4 sm:p-6 rounded-[20px] border-2 transition-all ${
                    language === 'en'
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  <div className="text-center space-y-2">
                    <div className="text-2xl sm:text-3xl">🇺🇸</div>
                    <p className="text-foreground text-sm sm:text-base">English</p>
                    <p className="text-muted-foreground text-xs sm:text-sm">Left-to-Right (LTR)</p>
                  </div>
                </button>

                <button
                  onClick={() => setLanguage('he')}
                  className={`p-4 sm:p-6 rounded-[20px] border-2 transition-all ${
                    language === 'he'
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  <div className="text-center space-y-2">
                    <div className="text-2xl sm:text-3xl">🇮🇱</div>
                    <p className="text-foreground text-sm sm:text-base">עברית</p>
                    <p className="text-muted-foreground text-xs sm:text-sm">מימין לשמאל (RTL)</p>
                  </div>
                </button>
              </div>
            </div>

            <div className="p-6 bg-secondary rounded-[20px]">
              <h3 className="text-foreground mb-4">
                {isRTL ? 'תצוגה מקדימה' : 'Preview'}
              </h3>
              <div className="bg-card p-4 rounded-xl border border-border">
                <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <p className="text-foreground">
                    {isRTL 
                      ? 'זהו דוגמה לטקסט בעברית. הכיוון הוא מימין לשמאל.'
                      : 'This is a sample text in English. The direction is left-to-right.'
                    }
                  </p>
                  <p className="text-muted-foreground">
                    {isRTL
                      ? 'הממשק כולו מתהפך אוטומטית כשעוברים לעברית.'
                      : 'The entire interface flips automatically when switching to Hebrew.'
                    }
                  </p>
                </div>
              </div>
            </div>

            <Button 
              onClick={handleSaveDefaultLanguage}
              className="bg-primary text-primary-foreground hover:bg-gold-hover w-full"
            >
              <Save className="w-4 h-4 mr-2" />
              {t.saveAsDefault}
            </Button>
          </div>
        </div>
      </Card>

      {/* Display Preferences */}
      <Card className="p-4 sm:p-6 lg:p-8 rounded-[20px] bg-card border border-border">
        <div className="space-y-6">
          <h2 className="text-foreground">
            {isRTL ? 'העדפות תצוגה' : 'Display Preferences'}
          </h2>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-foreground">
                  {isRTL ? 'הצג נתונים מספריים בפורמט LTR' : 'Show numeric data in LTR format'}
                </Label>
                <p className="text-muted-foreground">
                  {isRTL 
                    ? 'מספרים תמיד יוצגו משמאל לימין גם בממשק עברי'
                    : 'Numbers will always display left-to-right even in Hebrew interface'
                  }
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-foreground">
                  {isRTL ? 'הצג תאריכים בפורמט מקומי' : 'Show dates in local format'}
                </Label>
                <p className="text-muted-foreground">
                  {isRTL 
                    ? 'תאריכים יוצגו בפורמט המקומי של השפה הנבחרת'
                    : 'Dates will be shown in the local format of the selected language'
                  }
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-foreground">
                  {isRTL ? 'אנימציות מעבר בין שפות' : 'Language transition animations'}
                </Label>
                <p className="text-muted-foreground">
                  {isRTL 
                    ? 'הצג אנימציות חלקות בעת החלפת שפה'
                    : 'Show smooth animations when switching languages'
                  }
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>
      </Card>

      {/* Data & Export */}
      <Card className="p-4 sm:p-6 lg:p-8 rounded-[20px] bg-card border border-border">
        <div className="space-y-6">
          <h2 className="text-foreground">
            {isRTL ? 'נתונים וייצוא' : 'Data & Export'}
          </h2>

          <Separator />

          <div className="space-y-4">
            <div>
              <Label className="text-foreground mb-2 block">
                {isRTL ? 'ייצוא נתונים' : 'Export Data'}
              </Label>
              <p className="text-muted-foreground mb-4">
                {isRTL 
                  ? 'ייצא את כל נתוני הביצועים לקובץ CSV או JSON'
                  : 'Export all performance data to CSV or JSON file'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" className="rounded-xl border-border">
                  {isRTL ? 'ייצוא CSV' : 'Export CSV'}
                </Button>
                <Button variant="outline" className="rounded-xl border-border">
                  {isRTL ? 'ייצוא JSON' : 'Export JSON'}
                </Button>
              </div>
            </div>

            <Separator />

            <div>
              <Label className="text-foreground mb-2 block">
                {isRTL ? 'יבוא נתונים' : 'Import Data'}
              </Label>
              <p className="text-muted-foreground mb-4">
                {isRTL 
                  ? 'ייבא נתוני משחקים מקובץ חיצוני'
                  : 'Import match data from external file'
                }
              </p>
              <Button variant="outline" className="rounded-xl border-border">
                {isRTL ? 'בחר קובץ' : 'Choose File'}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Account & Security */}
      <Card className="p-4 sm:p-6 lg:p-8 rounded-[20px] bg-card border border-border">
        <div className="space-y-6">
          <h2 className="text-foreground">
            {isRTL ? 'חשבון ואבטחה' : 'Account & Security'}
          </h2>

          <Separator />

          <div className="space-y-4">
            <div>
              <Label className="text-foreground mb-2 block">
                {isRTL ? 'התנתקות' : 'Logout'}
              </Label>
              <p className="text-muted-foreground mb-4">
                {isRTL 
                  ? 'התנתק מהמערכת ומחק את הסשן הנוכחי'
                  : 'Sign out of the system and clear current session'
                }
              </p>
              <Button 
                variant="destructive" 
                onClick={handleLogout}
                className="rounded-xl gap-2"
              >
                <LogOut className="w-4 h-4" />
                {isRTL ? 'התנתק' : 'Log Out'}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card className="p-4 sm:p-6 lg:p-8 rounded-[20px] bg-secondary border border-border">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground">OB</span>
          </div>
          <h3 className="text-foreground">OR BENDA Performance Tracker</h3>
          <p className="text-muted-foreground">
            {isRTL 
              ? 'גרסה 1.0.0 • מערכת מעקב ביצועים דו-לשונית'
              : 'Version 1.0.0 • Bilingual Performance Tracking System'
            }
          </p>
        </div>
      </Card>
    </div>
  );
};
