# 🔐 מדריך מנהל מערכת OR BENDA / Admin System Guide

## 🇮🇱 עברית

### מהו מערכת האדמין?
מערכת האדמין היא פאנל ניהול מאובטח המיועד למנהל המערכת בלבד. המערכת מאפשרת ניהול משתמשים, אישור הרשמות חדשות, והשעיית משתמשים.

---

## 🔑 פרטי התחברות למנהל

### פרטי גישה:
```
שם משתמש: ADMIN
סיסמה: 60992138
```

⚠️ **חשוב לאבטחה:**
- פרטי התחברות אלה מיועדים למנהל המערכת בלבד
- בסביבת ייצור אמיתית, הסיסמה תהיה מוצפנת בשרת
- יש לשמור על פרטי התחברות אלה בסוד מוחלט
- ניסיונות גישה לא מורשים מתועדים

---

## 📋 איך להיכנס לפאנל אדמין?

### שלב 1: מעבר למסך התחברות מנהל
1. פתח את המערכת
2. במסך ההתחברות הראשי, גלול למטה
3. לחץ על **"🔒 גישת מנהל"** (Admin Access)
4. תועבר למסך התחברות מנהל מאובטח

### שלב 2: התחברות
1. הזן שם משתמש: **ADMIN**
2. הזן סיסמה: **60992138**
3. לחץ על **"התחבר כמנהל"**
4. תועבר לפאנל ניהול המשתמשים

---

## 👥 ניהול משתמשים

### סטטוסים של משתמשים:

1. **🟢 פעיל (Active)**
   - משתמש מאושר שיכול להתחבר למערכת
   - יש לו גישה מלאה לכל התכונות

2. **🟠 ממתין לאישור (Pending)**
   - משתמש חדש שנרשם ומחכה לאישור מנהל
   - לא יכול להתחבר עד שיאושר

3. **🔴 מושעה (Suspended)**
   - משתמש שהושעה על ידי המנהל
   - לא יכול להתחבר למערכת

---

## ⚙️ פעולות זמינות

### 1. אישור משתמש חדש (Approve)
- לוחצים על כפתור ✅ ליד משתמש עם סטטוס "ממתין לאישור"
- המשתמש יקבל סטטוס "פעיל" ויוכל להתחבר
- **שימוש:** לאשר הרשמות חדשות

### 2. דחיית משתמש (Reject)
- לוחצים על כפתור ❌ ליד משתמש עם סטטוס "ממתין לאישור"
- המשתמש יימחק מהמערכת לצמיתות
- **שימוש:** לדחות משתמשים לא רצויים

### 3. השעיית משתמש (Suspend)
- לוחצים על כפתור 🚫 ליד משתמש פעיל
- המשתמש יקבל סטטוס "מושעה" ולא יוכל להתחבר
- **שימוש:** להשעות משתמשים זמנית

### 4. הפעלת משתמש מחדש (Activate)
- לוחצים על כפתור ✅ ליד משתמש מושעה
- המשתמש יקבל סטטוס "פעיל" ויוכל להתחבר שוב
- **שימוש:** להפעיל מחדש משתמשים מושעים

### 5. מחיקת משתמש (Delete)
- לוחצים על כפתור 🗑️ ליד כל משתמש
- המשתמש יימחק מהמערכת לצמיתות
- **⚠️ פעולה בלתי הפיכה!**
- **הגנה:** משתמש ברירת המחדל (orbenda) לא ניתן למחיקה

---

## 📊 סטטיסטיקות

פאנל האדמין מציג 4 כרטיסי סטטיסטיקה:

1. **סה"כ משתמשים** - כמות כל המשתמשים במערכת
2. **פעילים** - כמות משתמשים עם גישה פעילה
3. **ממתינים לאישור** - כמות משתמשים שמחכים לאישור
4. **מושעים** - כמות משתמשים מושעים

---

## ⏱️ ניהול סשן

### תפוגת סשן:
- **סשן מנהל פג אחרי: 60 דקות** (שעה אחת)
- טיימר בפינה העליונה מציג את הזמן הנותר
- כאשר הסשן פג, תועבר אוטומטית למסך התחברות
- הודעה תופיע: "Admin session expired. Please log in again."

### התנתקות ידנית:
- לחץ על כפתור **"התנתק"** בפינה העליונה
- תועבר בחזרה למסך ההתחברות הראשי

---

## 🎨 עיצוב פאנל אדמין

### ערכת צבעים:
- **רקע:** גרדיאנט זהוב (#FFF8E1 → #FFECB3)
- **כרטיסים:** לבן עם גבול זהוב
- **כפתורים:** זהב (#FDD835) עם hover (#FBC02D)
- **תכונה:** פאנל האדמין תמיד במצב Light Mode לבהירות מקסימלית

---

## 🔒 אבטחה

### הגנות מובנות:

1. **נעילה אוטומטית**
   - אחרי 5 ניסיונות כושלים, הגישה תינעל ל-5 דקות
   
2. **תפוגת סשן**
   - סשן פג אוטומטית אחרי 60 דקות חוסר פעילות

3. **ניטור גישה**
   - כל ניסיונות הגישה מתועדים ב-localStorage
   
4. **הפרדת סשנים**
   - סשן אדמין נפרד לגמרי מסשן משתמש רגיל

5. **הגנה על משתמש ברירת מחדל**
   - משתמש 'orbenda' מוגן מפני מחיקה

---

## 📝 תרחישי שימוש נפוצים

### תרחיש 1: אישור משתמש חדש
```
1. משתמש נרשם למערכת
2. מנהל מתחבר לפאנל אדמין
3. מנהל רואה משתמש חדש עם סטטוס "ממתין לאישור"
4. מנהל לוחץ ✅ לאישור
5. משתמש מקבל הודעה ויכול להתחבר
```

### תרחיש 2: השעיית משתמש בעייתי
```
1. מנהל מתחבר לפאנל אדמין
2. מנהל מוצא משתמש פעיל שיש לו בעיות
3. מנהל לוחץ 🚫 להשעיה
4. המשתמש מושעה ולא יכול להתחבר
5. בעתיד, מנהל יכול להפעיל אותו מחדש
```

### תרחיש 3: מחיקת משתמש
```
1. מנהל מתחבר לפאנל אדמין
2. מנהל מוצא משתמש שיש למחוק
3. מנהל לוחץ 🗑️ למחיקה
4. מופיע דיאלוג אישור
5. מנהל מאשר - המשתמש נמחק לצמיתות
```

---

## 🌍 תמיכה רב-לשונית

פאנל האדמין תומך ב-4 שפות:
- 🇬🇧 אנגלית (English)
- 🇮🇱 עברית (עם RTL מלא)
- 🇵🇹 פורטוגזית (Português)
- 🇪🇸 ספרדית (Español)

החלף שפה בפינה העליונה בכל עת.

---

## ⚠️ אזהרות חשובות

1. **אל תשתף את פרטי ההתחברות** - פרטי האדמין מיועדים למנהל בלבד
2. **שים לב למחיקות** - מחיקת משתמש היא בלתי הפיכה
3. **בדוק לפני אישור** - וודא שהמשתמש לגיטימי לפני אישור
4. **נהל את הסשן** - שים לב לטיימר של 60 דקות
5. **בסביבת ייצור** - השתמש באימות דו-שלבי ותשתית מאובטחת

---

## 🛠️ פתרון בעיות

### לא יכול להתחבר?
- ✅ בדוק ששם המשתמש הוא **ADMIN** (באותיות גדולות)
- ✅ בדוק שהסיסמה היא **60992138** (ללא רווחים)
- ✅ אם נעול - חכה 5 דקות

### הסשן פג?
- ✅ התחבר מחדש עם פרטי האדמין
- ✅ הסשן פג אוטומטית אחרי 60 דקות

### לא רואה משתמשים חדשים?
- ✅ רענן את הדף
- ✅ בדוק ש-localStorage לא נמחק

---

## 📞 תמיכה

לשאלות או בעיות, צור קשר עם מפתח המערכת.

---

# 🇬🇧 English

## What is the Admin System?
The Admin System is a secure management panel designed exclusively for the system administrator. The system allows user management, approval of new registrations, and user suspension.

---

## 🔑 Admin Login Credentials

### Access Details:
```
Username: ADMIN
Password: 60992138
```

⚠️ **Security Important:**
- These credentials are for the system administrator only
- In a real production environment, the password would be encrypted on the server
- Keep these credentials strictly confidential
- Unauthorized access attempts are logged

---

## 📋 How to Access Admin Panel?

### Step 1: Navigate to Admin Login
1. Open the system
2. On the main login screen, scroll down
3. Click **"🔒 Admin Access"**
4. You'll be redirected to the secure admin login screen

### Step 2: Login
1. Enter username: **ADMIN**
2. Enter password: **60992138**
3. Click **"Log in as Admin"**
4. You'll be redirected to the user management panel

---

## 👥 User Management

### User Statuses:

1. **🟢 Active**
   - Approved user who can log in to the system
   - Has full access to all features

2. **🟠 Pending**
   - New user who registered and is waiting for admin approval
   - Cannot log in until approved

3. **🔴 Suspended**
   - User suspended by the administrator
   - Cannot log in to the system

---

## ⚙️ Available Actions

### 1. Approve New User
- Click ✅ button next to user with "Pending" status
- User gets "Active" status and can log in
- **Use:** To approve new registrations

### 2. Reject User
- Click ❌ button next to user with "Pending" status
- User is permanently deleted from the system
- **Use:** To reject unwanted users

### 3. Suspend User
- Click 🚫 button next to active user
- User gets "Suspended" status and cannot log in
- **Use:** To temporarily suspend users

### 4. Activate User
- Click ✅ button next to suspended user
- User gets "Active" status and can log in again
- **Use:** To reactivate suspended users

### 5. Delete User
- Click 🗑️ button next to any user
- User is permanently deleted from the system
- **⚠️ Irreversible action!**
- **Protection:** Default user (orbenda) cannot be deleted

---

## 📊 Statistics

The admin panel displays 4 statistics cards:

1. **Total Users** - Total number of users in the system
2. **Active** - Number of users with active access
3. **Pending Approval** - Number of users waiting for approval
4. **Suspended** - Number of suspended users

---

## ⏱️ Session Management

### Session Expiry:
- **Admin session expires after: 60 minutes** (one hour)
- Timer in top corner shows remaining time
- When session expires, automatically redirected to login screen
- Message appears: "Admin session expired. Please log in again."

### Manual Logout:
- Click **"Logout"** button in top corner
- Redirected back to main login screen

---

## 🎨 Admin Panel Design

### Color Scheme:
- **Background:** Gold gradient (#FFF8E1 → #FFECB3)
- **Cards:** White with gold border
- **Buttons:** Gold (#FDD835) with hover (#FBC02D)
- **Feature:** Admin panel is always in Light Mode for maximum clarity

---

## 🔒 Security

### Built-in Protections:

1. **Automatic Lockout**
   - After 5 failed attempts, access is locked for 5 minutes
   
2. **Session Expiry**
   - Session automatically expires after 60 minutes of inactivity

3. **Access Monitoring**
   - All access attempts are logged in localStorage
   
4. **Session Separation**
   - Admin session is completely separate from regular user session

5. **Default User Protection**
   - User 'orbenda' is protected from deletion

---

## 📝 Common Use Cases

### Scenario 1: Approve New User
```
1. User registers in the system
2. Admin logs in to admin panel
3. Admin sees new user with "Pending" status
4. Admin clicks ✅ to approve
5. User receives notification and can log in
```

### Scenario 2: Suspend Problematic User
```
1. Admin logs in to admin panel
2. Admin finds active user with issues
3. Admin clicks 🚫 to suspend
4. User is suspended and cannot log in
5. In future, admin can reactivate them
```

### Scenario 3: Delete User
```
1. Admin logs in to admin panel
2. Admin finds user to delete
3. Admin clicks 🗑️ to delete
4. Confirmation dialog appears
5. Admin confirms - user is permanently deleted
```

---

## 🌍 Multi-language Support

Admin panel supports 4 languages:
- 🇬🇧 English
- 🇮🇱 Hebrew (with full RTL)
- 🇵🇹 Portuguese
- 🇪🇸 Spanish

Change language in top corner at any time.

---

## ⚠️ Important Warnings

1. **Don't share login details** - Admin credentials are for admin only
2. **Be careful with deletions** - User deletion is irreversible
3. **Check before approving** - Verify user is legitimate before approval
4. **Manage your session** - Pay attention to 60-minute timer
5. **In production** - Use two-factor authentication and secure infrastructure

---

## 🛠️ Troubleshooting

### Can't log in?
- ✅ Check username is **ADMIN** (uppercase)
- ✅ Check password is **60992138** (no spaces)
- ✅ If locked - wait 5 minutes

### Session expired?
- ✅ Log in again with admin credentials
- ✅ Session expires automatically after 60 minutes

### Not seeing new users?
- ✅ Refresh the page
- ✅ Check localStorage wasn't cleared

---

## 📞 Support

For questions or issues, contact the system developer.
