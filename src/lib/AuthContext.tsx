import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  username: string;
  email: string;
  password: string;
  createdAt: number;
  status: 'active' | 'pending' | 'suspended';
  role: 'user' | 'admin';
  lastLogin?: number;
  approvedBy?: string;
  approvedAt?: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isAdmin: boolean;
  currentUser: string | null;
  login: (username: string, password: string, rememberMe: boolean) => Promise<boolean>;
  adminLogin: (username: string, password: string, rememberMe: boolean) => Promise<boolean>;
  logout: () => void;
  adminLogout: () => void;
  register: (username: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  checkUsernameExists: (username: string) => boolean;
  checkEmailExists: (email: string) => boolean;
  getAllUsers: () => User[];
  getUser: (username: string) => User | undefined;
  addUser: (user: Omit<User, 'createdAt'>) => { success: boolean; error?: string };
  updateUser: (username: string, updates: Partial<Omit<User, 'username' | 'createdAt'>>) => { success: boolean; error?: string };
  approveUser: (username: string) => void;
  rejectUser: (username: string) => void;
  suspendUser: (username: string) => void;
  activateUser: (username: string) => void;
  deleteUser: (username: string) => void;
  failedAttempts: number;
  isLocked: boolean;
  lockoutTime: number | null;
  adminFailedAttempts: number;
  adminIsLocked: boolean;
  adminLockoutTime: number | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Admin credentials - in production, this would be handled by a backend with encryption
const ADMIN_CREDENTIALS = {
  username: 'ADMIN',
  password: '60992138',
};

// Default demo user - in production, this would be handled by a backend
const DEFAULT_USER: User = {
  username: 'orbenda',
  email: 'or@benda.com',
  password: 'OB2025!',
  createdAt: Date.now(),
  status: 'active',
  role: 'user',
  lastLogin: Date.now(),
  approvedBy: 'ADMIN',
  approvedAt: Date.now(),
};

const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
const ADMIN_SESSION_TIMEOUT = 60 * 60 * 1000; // 60 minutes in milliseconds
const USERS_STORAGE_KEY = 'or-benda-users';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState<number>(0);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [adminFailedAttempts, setAdminFailedAttempts] = useState<number>(0);
  const [adminLockoutTime, setAdminLockoutTime] = useState<number | null>(null);
  const [adminIsLocked, setAdminIsLocked] = useState<boolean>(false);

  // Initialize users storage with default user
  useEffect(() => {
    const existingUsers = localStorage.getItem(USERS_STORAGE_KEY);
    if (!existingUsers) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([DEFAULT_USER]));
    }
  }, []);

  // Check for existing session on mount
  useEffect(() => {
    // Check admin session
    const adminSession = localStorage.getItem('or-benda-admin-session');
    const adminExpiry = localStorage.getItem('or-benda-admin-session-expiry');
    
    if (adminSession === 'authenticated' && adminExpiry) {
      const expiryTime = parseInt(adminExpiry, 10);
      if (Date.now() < expiryTime) {
        setIsAdmin(true);
        setCurrentUser('ADMIN');
      } else {
        // Admin session expired
        localStorage.removeItem('or-benda-admin-session');
        localStorage.removeItem('or-benda-admin-session-expiry');
      }
    }

    // Check regular user session (only if not admin)
    if (!adminSession) {
      const session = localStorage.getItem('or-benda-session');
      const username = localStorage.getItem('or-benda-current-user');
      const rememberMe = localStorage.getItem('or-benda-remember-me');
      const sessionExpiry = localStorage.getItem('or-benda-session-expiry');

      if (session === 'authenticated' && username) {
        if (rememberMe === 'true') {
          // Remember Me session - no expiry check
          setIsAuthenticated(true);
          setCurrentUser(username);
        } else if (sessionExpiry) {
          // Regular session - check expiry
          const expiryTime = parseInt(sessionExpiry, 10);
          if (Date.now() < expiryTime) {
            setIsAuthenticated(true);
            setCurrentUser(username);
          } else {
            // Session expired
            localStorage.removeItem('or-benda-session');
            localStorage.removeItem('or-benda-session-expiry');
            localStorage.removeItem('or-benda-current-user');
          }
        }
      }
    }

    // Check user lockout state
    const storedLockout = localStorage.getItem('or-benda-lockout');
    if (storedLockout) {
      const lockout = parseInt(storedLockout, 10);
      if (Date.now() < lockout) {
        setLockoutTime(lockout);
        setIsLocked(true);
      } else {
        // Lockout expired
        localStorage.removeItem('or-benda-lockout');
        localStorage.removeItem('or-benda-failed-attempts');
      }
    }

    // Load user failed attempts
    const attempts = localStorage.getItem('or-benda-failed-attempts');
    if (attempts) {
      setFailedAttempts(parseInt(attempts, 10));
    }

    // Check admin lockout state
    const adminStoredLockout = localStorage.getItem('or-benda-admin-lockout');
    if (adminStoredLockout) {
      const lockout = parseInt(adminStoredLockout, 10);
      if (Date.now() < lockout) {
        setAdminLockoutTime(lockout);
        setAdminIsLocked(true);
      } else {
        // Lockout expired
        localStorage.removeItem('or-benda-admin-lockout');
        localStorage.removeItem('or-benda-admin-failed-attempts');
      }
    }

    // Load admin failed attempts
    const adminAttempts = localStorage.getItem('or-benda-admin-failed-attempts');
    if (adminAttempts) {
      setAdminFailedAttempts(parseInt(adminAttempts, 10));
    }
  }, []);

  // Check user lockout timer
  useEffect(() => {
    if (lockoutTime && Date.now() >= lockoutTime) {
      setIsLocked(false);
      setLockoutTime(null);
      setFailedAttempts(0);
      localStorage.removeItem('or-benda-lockout');
      localStorage.removeItem('or-benda-failed-attempts');
    }

    if (lockoutTime) {
      const timer = setTimeout(() => {
        setIsLocked(false);
        setLockoutTime(null);
        setFailedAttempts(0);
        localStorage.removeItem('or-benda-lockout');
        localStorage.removeItem('or-benda-failed-attempts');
      }, lockoutTime - Date.now());

      return () => clearTimeout(timer);
    }
  }, [lockoutTime]);

  // Check admin lockout timer
  useEffect(() => {
    if (adminLockoutTime && Date.now() >= adminLockoutTime) {
      setAdminIsLocked(false);
      setAdminLockoutTime(null);
      setAdminFailedAttempts(0);
      localStorage.removeItem('or-benda-admin-lockout');
      localStorage.removeItem('or-benda-admin-failed-attempts');
    }

    if (adminLockoutTime) {
      const timer = setTimeout(() => {
        setAdminIsLocked(false);
        setAdminLockoutTime(null);
        setAdminFailedAttempts(0);
        localStorage.removeItem('or-benda-admin-lockout');
        localStorage.removeItem('or-benda-admin-failed-attempts');
      }, adminLockoutTime - Date.now());

      return () => clearTimeout(timer);
    }
  }, [adminLockoutTime]);

  // Check admin session expiry
  useEffect(() => {
    if (isAdmin) {
      const checkInterval = setInterval(() => {
        const adminExpiry = localStorage.getItem('or-benda-admin-session-expiry');
        if (adminExpiry) {
          const expiryTime = parseInt(adminExpiry, 10);
          if (Date.now() >= expiryTime) {
            adminLogout();
          }
        }
      }, 60000); // Check every minute

      return () => clearInterval(checkInterval);
    }
  }, [isAdmin]);

  // Get all users from storage
  const getUsers = (): User[] => {
    const usersData = localStorage.getItem(USERS_STORAGE_KEY);
    return usersData ? JSON.parse(usersData) : [DEFAULT_USER];
  };

  // Save users to storage
  const saveUsers = (users: User[]) => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  };

  // Get all users (admin only)
  const getAllUsers = (): User[] => {
    return getUsers();
  };

  // Get single user
  const getUser = (username: string): User | undefined => {
    const users = getUsers();
    return users.find((u) => u.username === username);
  };

  // Find user by username or email
  const findUser = (usernameOrEmail: string): User | undefined => {
    const users = getUsers();
    return users.find(
      (user) => user.username === usernameOrEmail || user.email === usernameOrEmail
    );
  };

  // Add user (admin only)
  const addUser = (user: Omit<User, 'createdAt'>): { success: boolean; error?: string } => {
    // Check if username already exists
    if (checkUsernameExists(user.username)) {
      return { success: false, error: 'username_exists' };
    }

    // Check if email already exists
    if (checkEmailExists(user.email)) {
      return { success: false, error: 'email_exists' };
    }

    const newUser: User = {
      ...user,
      createdAt: Date.now(),
    };

    const users = getUsers();
    users.push(newUser);
    saveUsers(users);

    return { success: true };
  };

  // Update user (admin only)
  const updateUser = (
    username: string,
    updates: Partial<Omit<User, 'username' | 'createdAt'>>
  ): { success: boolean; error?: string } => {
    const users = getUsers();
    const userIndex = users.findIndex((u) => u.username === username);

    if (userIndex === -1) {
      return { success: false, error: 'user_not_found' };
    }

    // Check if email is being updated and if it already exists
    if (updates.email && updates.email !== users[userIndex].email) {
      const emailExists = users.some(
        (u) => u.username !== username && u.email === updates.email
      );
      if (emailExists) {
        return { success: false, error: 'email_exists' };
      }
    }

    users[userIndex] = {
      ...users[userIndex],
      ...updates,
    };

    saveUsers(users);
    return { success: true };
  };

  // Check if username exists
  const checkUsernameExists = (username: string): boolean => {
    const users = getUsers();
    return users.some((user) => user.username === username);
  };

  // Check if email exists
  const checkEmailExists = (email: string): boolean => {
    const users = getUsers();
    return users.some((user) => user.email === email);
  };

  // Register new user (requires admin approval)
  const register = async (
    username: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Check if username already exists
    if (checkUsernameExists(username)) {
      return { success: false, error: 'username_exists' };
    }

    // Check if email already exists
    if (checkEmailExists(email)) {
      return { success: false, error: 'email_exists' };
    }

    // Create new user with pending status
    const newUser: User = {
      username,
      email,
      password,
      createdAt: Date.now(),
      status: 'pending', // Requires admin approval
      role: 'user',
    };

    // Add to users
    const users = getUsers();
    users.push(newUser);
    saveUsers(users);

    return { success: true };
  };

  // Approve user (admin only)
  const approveUser = (username: string) => {
    const users = getUsers();
    const userIndex = users.findIndex((u) => u.username === username);
    if (userIndex !== -1) {
      users[userIndex].status = 'active';
      users[userIndex].approvedBy = 'ADMIN';
      users[userIndex].approvedAt = Date.now();
      saveUsers(users);
    }
  };

  // Reject user (admin only)
  const rejectUser = (username: string) => {
    const users = getUsers();
    const filteredUsers = users.filter((u) => u.username !== username);
    saveUsers(filteredUsers);
  };

  // Suspend user (admin only)
  const suspendUser = (username: string) => {
    const users = getUsers();
    const userIndex = users.findIndex((u) => u.username === username);
    if (userIndex !== -1) {
      users[userIndex].status = 'suspended';
      saveUsers(users);
    }
  };

  // Activate user (admin only)
  const activateUser = (username: string) => {
    const users = getUsers();
    const userIndex = users.findIndex((u) => u.username === username);
    if (userIndex !== -1) {
      users[userIndex].status = 'active';
      saveUsers(users);
    }
  };

  // Delete user (admin only)
  const deleteUser = (username: string) => {
    const users = getUsers();
    const filteredUsers = users.filter((u) => u.username !== username);
    saveUsers(filteredUsers);
  };

  const login = async (username: string, password: string, rememberMe: boolean): Promise<boolean> => {
    // Check if locked out
    if (isLocked) {
      return false;
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Find user
    const user = findUser(username);

    // Validate credentials and status
    const isValid = user && user.password === password && user.status === 'active';

    if (isValid) {
      // Update last login
      const users = getUsers();
      const userIndex = users.findIndex((u) => u.username === user.username);
      if (userIndex !== -1) {
        users[userIndex].lastLogin = Date.now();
        saveUsers(users);
      }

      // Successful login
      setIsAuthenticated(true);
      setCurrentUser(user.username);
      setFailedAttempts(0);
      localStorage.setItem('or-benda-session', 'authenticated');
      localStorage.setItem('or-benda-current-user', user.username);
      localStorage.removeItem('or-benda-failed-attempts');
      localStorage.removeItem('or-benda-lockout');

      if (rememberMe) {
        // Remember Me - no expiry
        localStorage.setItem('or-benda-remember-me', 'true');
      } else {
        // Regular session - 24 hour expiry
        const expiry = Date.now() + 24 * 60 * 60 * 1000;
        localStorage.setItem('or-benda-session-expiry', expiry.toString());
        localStorage.removeItem('or-benda-remember-me');
      }

      return true;
    } else {
      // Failed login
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);
      localStorage.setItem('or-benda-failed-attempts', newAttempts.toString());

      if (newAttempts >= MAX_ATTEMPTS) {
        // Lock out user
        const lockout = Date.now() + LOCKOUT_DURATION;
        setLockoutTime(lockout);
        setIsLocked(true);
        localStorage.setItem('or-benda-lockout', lockout.toString());
      }

      return false;
    }
  };

  // Admin login
  const adminLogin = async (username: string, password: string, rememberMe: boolean): Promise<boolean> => {
    // Check if locked out
    if (adminIsLocked) {
      return false;
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validate admin credentials
    const isValid = username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;

    if (isValid) {
      // Successful admin login
      setIsAdmin(true);
      setCurrentUser('ADMIN');
      setAdminFailedAttempts(0);
      localStorage.setItem('or-benda-admin-session', 'authenticated');
      
      // Admin session - 60 minute expiry (always)
      const expiry = Date.now() + ADMIN_SESSION_TIMEOUT;
      localStorage.setItem('or-benda-admin-session-expiry', expiry.toString());
      localStorage.removeItem('or-benda-admin-failed-attempts');
      localStorage.removeItem('or-benda-admin-lockout');

      return true;
    } else {
      // Failed admin login
      const newAttempts = adminFailedAttempts + 1;
      setAdminFailedAttempts(newAttempts);
      localStorage.setItem('or-benda-admin-failed-attempts', newAttempts.toString());

      if (newAttempts >= MAX_ATTEMPTS) {
        // Lock out admin attempts
        const lockout = Date.now() + LOCKOUT_DURATION;
        setAdminLockoutTime(lockout);
        setAdminIsLocked(true);
        localStorage.setItem('or-benda-admin-lockout', lockout.toString());
      }

      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('or-benda-session');
    localStorage.removeItem('or-benda-session-expiry');
    localStorage.removeItem('or-benda-remember-me');
    localStorage.removeItem('or-benda-current-user');
    
    // Note: We don't clear theme preference on logout
    // Theme preference is preserved across sessions
  };

  const adminLogout = () => {
    setIsAdmin(false);
    setCurrentUser(null);
    localStorage.removeItem('or-benda-admin-session');
    localStorage.removeItem('or-benda-admin-session-expiry');
    
    // Note: We don't clear theme preference on logout
    // Theme preference is preserved across sessions
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isAdmin,
        currentUser,
        login,
        adminLogin,
        logout,
        adminLogout,
        register,
        checkUsernameExists,
        checkEmailExists,
        getAllUsers,
        getUser,
        addUser,
        updateUser,
        approveUser,
        rejectUser,
        suspendUser,
        activateUser,
        deleteUser,
        failedAttempts,
        isLocked,
        lockoutTime,
        adminFailedAttempts,
        adminIsLocked,
        adminLockoutTime,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
