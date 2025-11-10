import React, { useState, useEffect } from 'react';
import { useAuth } from '../../lib/AuthContext';
import { useLanguage } from '../../lib/LanguageContext';
import { useData } from '../../lib/DataContext';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../ui/tooltip';
import {
  Shield,
  Users,
  UserCheck,
  UserX,
  Clock,
  LogOut,
  CheckCircle2,
  XCircle,
  Ban,
  Trash2,
  UserPlus,
  Edit,
  Eye,
  EyeOff,
  Search,
  Filter,
  AlertCircle,
  Key,
  FileText,
  Dumbbell,
  Video,
  Link as LinkIcon,
  Calendar,
} from 'lucide-react';
import { LanguageSelector } from '../LanguageSelector';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner@2.0.3';

type FilterStatus = 'all' | 'active' | 'pending' | 'suspended';
type AdminTab = 'users' | 'analysis';

export const AdminDashboard: React.FC = () => {
  const {
    adminLogout,
    getAllUsers,
    getUser,
    addUser,
    updateUser,
    approveUser,
    rejectUser,
    suspendUser,
    activateUser,
    deleteUser,
  } = useAuth();
  const {
    seasons,
    deleteAnalysisItem,
    deleteDrill,
    updateAnalysisItem,
    updateDrill,
  } = useData();
  const { t, isRTL } = useLanguage();

  const [activeTab, setActiveTab] = useState<AdminTab>('users');
  const [users, setUsers] = useState(getAllUsers());
  const [filteredUsers, setFilteredUsers] = useState(users);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  
  // Get all analysis items and drills across all seasons/clubs
  const [allAnalysis, setAllAnalysis] = useState<any[]>([]);
  const [allDrillsList, setAllDrillsList] = useState<any[]>([]);
  
  // Dialog states
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showActionDialog, setShowActionDialog] = useState(false);
  
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | 'suspend' | 'activate' | null>(null);
  const [actionReason, setActionReason] = useState('');
  
  // Form states
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user' as 'user' | 'admin',
    status: 'active' as 'active' | 'pending' | 'suspended',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showViewPassword, setShowViewPassword] = useState(false);

  const [sessionTimeRemaining, setSessionTimeRemaining] = useState<string>('');
  
  // Dialog states for analysis/drills
  const [showDeleteAnalysisDialog, setShowDeleteAnalysisDialog] = useState(false);
  const [showDeleteDrillDialog, setShowDeleteDrillDialog] = useState(false);
  const [showEditAnalysisDialog, setShowEditAnalysisDialog] = useState(false);
  const [showEditDrillDialog, setShowEditDrillDialog] = useState(false);
  const [selectedAnalysisId, setSelectedAnalysisId] = useState<string | null>(null);
  const [selectedDrillId, setSelectedDrillId] = useState<string | null>(null);
  
  // Load all analysis and drills
  useEffect(() => {
    const analysis: any[] = [];
    const drills: any[] = [];
    
    seasons.forEach(season => {
      season.clubs.forEach(club => {
        club.analysisItems.forEach(item => {
          analysis.push({
            ...item,
            seasonName: season.name,
            clubName: club.name,
            seasonId: season.id,
            clubId: club.id,
          });
        });
        club.drills.forEach(drill => {
          drills.push({
            ...drill,
            seasonName: season.name,
            clubName: club.name,
            seasonId: season.id,
            clubId: club.id,
          });
        });
      });
    });
    
    setAllAnalysis(analysis);
    setAllDrillsList(drills);
  }, [seasons]);

  // Update session timer
  useEffect(() => {
    const updateTimer = () => {
      const expiry = localStorage.getItem('or-benda-admin-session-expiry');
      if (expiry) {
        const remaining = parseInt(expiry, 10) - Date.now();
        if (remaining > 0) {
          const minutes = Math.floor(remaining / 60000);
          const seconds = Math.floor((remaining % 60000) / 1000);
          setSessionTimeRemaining(`${minutes}:${seconds.toString().padStart(2, '0')}`);
        } else {
          setSessionTimeRemaining('Expired');
        }
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter and search users
  useEffect(() => {
    let filtered = users;

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((u) => u.status === filterStatus);
    }

    // Apply search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.username.toLowerCase().includes(term) ||
          u.email.toLowerCase().includes(term)
      );
    }

    setFilteredUsers(filtered);
  }, [users, filterStatus, searchTerm]);

  const refreshUsers = () => {
    setUsers(getAllUsers());
  };

  const handleDeleteAnalysis = () => {
    if (!selectedAnalysisId) return;
    
    // Find the analysis item with season and club info
    const analysisItem = allAnalysis.find(a => a.id === selectedAnalysisId);
    if (!analysisItem) return;
    
    deleteAnalysisItem(selectedAnalysisId);
    toast.success(
      isRTL ? 'ניתוח נמחק בהצלחה' : 'Analysis deleted successfully',
      { icon: <Trash2 className="w-5 h-5 text-red-500" /> }
    );
    setShowDeleteAnalysisDialog(false);
    setSelectedAnalysisId(null);
  };

  const handleDeleteDrill = () => {
    if (!selectedDrillId) return;
    
    deleteDrill(selectedDrillId);
    toast.success(
      isRTL ? 'תרגיל נמחק בהצלחה' : 'Drill deleted successfully',
      { icon: <Trash2 className="w-5 h-5 text-red-500" /> }
    );
    setShowDeleteDrillDialog(false);
    setSelectedDrillId(null);
  };

  const resetForm = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      role: 'user',
      status: 'active',
    });
    setFormErrors({});
    setActionReason('');
    setShowPassword(false);
    setShowViewPassword(false);
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.username.trim()) {
      errors.username = isRTL ? 'שם משתמש נדרש' : 'Username is required';
    } else if (formData.username.length < 3) {
      errors.username = isRTL ? 'שם משתמש חייב להיות לפחות 3 תווים' : 'Username must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      errors.email = isRTL ? 'אימייל נדרש' : 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = isRTL ? 'אימייל לא תקין' : 'Invalid email format';
    }

    if (showAddDialog && !formData.password) {
      errors.password = isRTL ? 'סיסמה נדרשת' : 'Password is required';
    } else if (formData.password && formData.password.length < 8) {
      errors.password = isRTL ? 'סיסמה חייבת להיות לפחות 8 תווים' : 'Password must be at least 8 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddUser = () => {
    if (!validateForm()) return;

    const result = addUser({
      username: formData.username,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      status: formData.status,
    });

    if (result.success) {
      toast.success(
        isRTL ? `משתמש ${formData.username} נוסף בהצלחה` : `User ${formData.username} added successfully`,
        { icon: <UserPlus className="w-5 h-5 text-green-500" /> }
      );
      refreshUsers();
      setShowAddDialog(false);
      resetForm();
    } else {
      if (result.error === 'username_exists') {
        setFormErrors({ username: isRTL ? 'שם משתמש כבר קיים' : 'Username already exists' });
      } else if (result.error === 'email_exists') {
        setFormErrors({ email: isRTL ? 'אימייל כבר קיים' : 'Email already exists' });
      }
    }
  };

  const handleEditUser = () => {
    if (!selectedUser || !validateForm()) return;

    const updates: any = {
      email: formData.email,
      role: formData.role,
      status: formData.status,
    };

    if (formData.password) {
      updates.password = formData.password;
    }

    const result = updateUser(selectedUser, updates);

    if (result.success) {
      toast.success(
        isRTL ? `משתמש ${selectedUser} עודכן בהצלחה` : `User ${selectedUser} updated successfully`,
        { icon: <CheckCircle2 className="w-5 h-5 text-green-500" /> }
      );
      refreshUsers();
      setShowEditDialog(false);
      resetForm();
      setSelectedUser(null);
    } else {
      if (result.error === 'email_exists') {
        setFormErrors({ email: isRTL ? 'אימייל כבר קיים' : 'Email already exists' });
      }
    }
  };

  const handleAction = (username: string, action: typeof actionType) => {
    setSelectedUser(username);
    setActionType(action);
    setShowActionDialog(true);
  };

  const confirmAction = () => {
    if (!selectedUser || !actionType) return;

    switch (actionType) {
      case 'approve':
        approveUser(selectedUser);
        toast.success(
          isRTL ? `משתמש ${selectedUser} אושר בהצלחה` : `User ${selectedUser} approved successfully`,
          { icon: <CheckCircle2 className="w-5 h-5 text-green-500" /> }
        );
        break;
      case 'reject':
        rejectUser(selectedUser);
        toast.success(
          isRTL ? `משתמש ${selectedUser} נדחה ונמחק` : `User ${selectedUser} rejected and removed`,
          { icon: <XCircle className="w-5 h-5 text-orange-500" /> }
        );
        break;
      case 'suspend':
        suspendUser(selectedUser);
        toast.success(
          isRTL ? `משתמש ${selectedUser} הושעה` : `User ${selectedUser} suspended`,
          { icon: <Ban className="w-5 h-5 text-red-500" /> }
        );
        break;
      case 'activate':
        activateUser(selectedUser);
        toast.success(
          isRTL ? `משתמש ${selectedUser} הופעל מחדש` : `User ${selectedUser} activated`,
          { icon: <UserCheck className="w-5 h-5 text-green-500" /> }
        );
        break;
    }

    refreshUsers();
    setShowActionDialog(false);
    setSelectedUser(null);
    setActionType(null);
    setActionReason('');
  };

  const handleDelete = () => {
    if (!selectedUser) return;

    deleteUser(selectedUser);
    toast.success(
      isRTL ? `משתמש ${selectedUser} נמחק לצמיתות` : `User ${selectedUser} permanently deleted`,
      { icon: <Trash2 className="w-5 h-5 text-red-500" /> }
    );

    refreshUsers();
    setShowDeleteDialog(false);
    setSelectedUser(null);
  };

  const openEditDialog = (username: string) => {
    const user = getUser(username);
    if (!user) return;

    setSelectedUser(username);
    setFormData({
      username: user.username,
      email: user.email,
      password: '',
      role: user.role,
      status: user.status,
    });
    setShowEditDialog(true);
  };

  const openViewDialog = (username: string) => {
    setSelectedUser(username);
    setShowViewDialog(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            {isRTL ? 'פעיל' : 'Active'}
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-orange-500/10 text-orange-700 border-orange-500/20">
            <Clock className="w-3 h-3 mr-1" />
            {isRTL ? 'ממתין' : 'Pending'}
          </Badge>
        );
      case 'suspended':
        return (
          <Badge className="bg-red-500/10 text-red-700 border-red-500/20">
            <Ban className="w-3 h-3 mr-1" />
            {isRTL ? 'מושעה' : 'Suspended'}
          </Badge>
        );
      default:
        return null;
    }
  };

  const getRoleBadge = (role: string) => {
    if (role === 'admin') {
      return (
        <Badge className="bg-purple-500/10 text-purple-700 border-purple-500/20">
          <Shield className="w-3 h-3 mr-1" />
          {isRTL ? 'מנהל' : 'Admin'}
        </Badge>
      );
    }
    return (
      <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">
        <Users className="w-3 h-3 mr-1" />
        {isRTL ? 'משתמש' : 'User'}
      </Badge>
    );
  };

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return isRTL ? 'אף פעם' : 'Never';
    return new Date(timestamp).toLocaleDateString(isRTL ? 'he-IL' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const translations = {
    title: {
      en: 'Admin Dashboard',
      he: 'לוח בקרה מנהל',
      pt: 'Painel do Administrador',
      es: 'Panel de Administrador',
    },
    subtitle: {
      en: 'User Management & System Control',
      he: 'ניהול משתמשים ובקרת מערכת',
      pt: 'Gerenciamento de Usuários e Controle do Sistema',
      es: 'Gestión de Usuarios y Control del Sistema',
    },
    sessionExpires: {
      en: 'Session expires in',
      he: 'הסשן יפוג בעוד',
      pt: 'Sessão expira em',
      es: 'La sesión expira en',
    },
    addUser: {
      en: 'Add User',
      he: 'הוסף משתמש',
      pt: 'Adicionar Usuário',
      es: 'Añadir Usuario',
    },
    search: {
      en: 'Search users...',
      he: 'חפש משתמשים...',
      pt: 'Buscar usuários...',
      es: 'Buscar usuarios...',
    },
    filter: {
      en: 'Filter',
      he: 'סנן',
      pt: 'Filtrar',
      es: 'Filtrar',
    },
    all: {
      en: 'All',
      he: 'הכל',
      pt: 'Todos',
      es: 'Todos',
    },
    username: {
      en: 'Username',
      he: 'שם משתמש',
      pt: 'Nome de Usuário',
      es: 'Usuario',
    },
    email: {
      en: 'Email',
      he: 'אימייל',
      pt: 'E-mail',
      es: 'Correo',
    },
    role: {
      en: 'Role',
      he: 'תפקיד',
      pt: 'Função',
      es: 'Rol',
    },
    status: {
      en: 'Status',
      he: 'סטטוס',
      pt: 'Status',
      es: 'Estado',
    },
    registered: {
      en: 'Registered',
      he: 'נרשם',
      pt: 'Registrado',
      es: 'Registrado',
    },
    lastLogin: {
      en: 'Last Login',
      he: 'התחברות אחרונה',
      pt: 'Último Login',
      es: 'Último Inicio',
    },
    actions: {
      en: 'Actions',
      he: 'פעולות',
      pt: 'Ações',
      es: 'Acciones',
    },
    password: {
      en: 'Password',
      he: 'סיסמה',
      pt: 'Senha',
      es: 'Contraseña',
    },
    reason: {
      en: 'Reason (optional)',
      he: 'סיבה (אופציונלי)',
      pt: 'Motivo (opcional)',
      es: 'Razón (opcional)',
    },
  };

  const lang = isRTL ? 'he' : t.languageToggle.includes('Português') ? 'pt' : t.languageToggle.includes('Español') ? 'es' : 'en';

  const stats = {
    total: users.length,
    active: users.filter((u) => u.status === 'active').length,
    pending: users.filter((u) => u.status === 'pending').length,
    suspended: users.filter((u) => u.status === 'suspended').length,
  };

  return (
    <TooltipProvider>
      <div
        className="min-h-screen bg-gradient-to-br from-[#FFF8E1] via-[#FFF9E6] to-[#FFECB3] p-4 md:p-8"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        {/* Top Controls */}
        <div className="fixed top-4 right-4 flex items-center gap-2 z-50">
          <LanguageSelector />
        </div>

        {/* Header */}
        <div className="max-w-7xl mx-auto mb-8">
          <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FDD835] to-[#FBC02D] flex items-center justify-center shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-[#1A1A1A]">
                    {translations.title[lang]}
                  </h1>
                  <p className="text-sm text-[#666]">
                    {translations.subtitle[lang]}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-2 text-sm text-[#666]">
                  <Clock className="w-4 h-4" />
                  <span>{translations.sessionExpires[lang]}: {sessionTimeRemaining}</span>
                </div>
                <Button
                  onClick={adminLogout}
                  variant="outline"
                  className="border-[#FDD835] text-[#1A1A1A] hover:bg-[#FDD835]/10"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {isRTL ? 'התנתק' : 'Logout'}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats */}
        <div className="max-w-7xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-[#666]">{isRTL ? 'סה"כ משתמשים' : 'Total Users'}</p>
                <p className="text-2xl font-bold text-[#1A1A1A]">{stats.total}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-[#666]">{isRTL ? 'פעילים' : 'Active'}</p>
                <p className="text-2xl font-bold text-[#1A1A1A]">{stats.active}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-[#666]">{isRTL ? 'ממתינים' : 'Pending'}</p>
                <p className="text-2xl font-bold text-[#1A1A1A]">{stats.pending}</p>
              </div>
            </div>
          </Card>

          <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                <Ban className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-[#666]">{isRTL ? 'מושעים' : 'Suspended'}</p>
                <p className="text-2xl font-bold text-[#1A1A1A]">{stats.suspended}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content with Tabs */}
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as AdminTab)} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-white border border-[#E0E0E0] rounded-[20px] p-1 mb-8">
              <TabsTrigger 
                value="users" 
                className="data-[state=active]:bg-[#FDD835] data-[state=active]:text-[#1A1A1A] rounded-[16px]"
              >
                <Users className="w-4 h-4 mr-2" />
                {isRTL ? 'ניהול משתמשים' : 'User Management'}
              </TabsTrigger>
              <TabsTrigger 
                value="analysis" 
                className="data-[state=active]:bg-[#FDD835] data-[state=active]:text-[#1A1A1A] rounded-[16px]"
              >
                <FileText className="w-4 h-4 mr-2" />
                {isRTL ? 'ניתוחים ותרגילים' : 'Analysis & Drills'}
              </TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg overflow-hidden">
            {/* Toolbar */}
            <div className="p-6 border-b border-[#E0E0E0] space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h2 className="text-xl font-semibold text-[#1A1A1A] flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#FDD835]" />
                  {isRTL ? 'ניהול משתמשים' : 'User Management'}
                </h2>
                <Button
                  onClick={() => {
                    resetForm();
                    setShowAddDialog(true);
                  }}
                  className="bg-[#FDD835] hover:bg-[#FBC02D] text-[#1A1A1A]"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  {translations.addUser[lang]}
                </Button>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
                  <Input
                    placeholder={translations.search[lang]}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white border-[#E0E0E0]"
                  />
                </div>
                <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as FilterStatus)}>
                  <SelectTrigger className="w-full md:w-[200px] bg-white border-[#E0E0E0]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E0E0E0]">
                    <SelectItem value="all">{translations.all[lang]}</SelectItem>
                    <SelectItem value="active">{isRTL ? 'פעיל' : 'Active'}</SelectItem>
                    <SelectItem value="pending">{isRTL ? 'ממתין' : 'Pending'}</SelectItem>
                    <SelectItem value="suspended">{isRTL ? 'מושעה' : 'Suspended'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#FFF8E1]">
                    <TableHead className="text-[#1A1A1A] font-semibold">{translations.username[lang]}</TableHead>
                    <TableHead className="text-[#1A1A1A] font-semibold">{translations.email[lang]}</TableHead>
                    <TableHead className="text-[#1A1A1A] font-semibold">{translations.role[lang]}</TableHead>
                    <TableHead className="text-[#1A1A1A] font-semibold">{translations.status[lang]}</TableHead>
                    <TableHead className="text-[#1A1A1A] font-semibold">{translations.registered[lang]}</TableHead>
                    <TableHead className="text-[#1A1A1A] font-semibold">{translations.lastLogin[lang]}</TableHead>
                    <TableHead className="text-[#1A1A1A] font-semibold text-center">{translations.actions[lang]}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-[#666]">
                        {isRTL ? 'לא נמצאו משתמשים' : 'No users found'}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => (
                      <TableRow key={user.username} className="hover:bg-[#FFF8E1]/50">
                        <TableCell className="font-medium text-[#1A1A1A]">{user.username}</TableCell>
                        <TableCell className="text-[#666]">{user.email}</TableCell>
                        <TableCell>{getRoleBadge(user.role)}</TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell className="text-[#666] text-sm">{formatDate(user.createdAt)}</TableCell>
                        <TableCell className="text-[#666] text-sm">{formatDate(user.lastLogin)}</TableCell>
                        <TableCell>
                          <div className="flex items-center justify-center gap-1">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => openViewDialog(user.username)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Eye className="w-4 h-4 text-blue-600" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent className="bg-[#1A1A1A] text-white">
                                {isRTL ? 'צפה' : 'View'}
                              </TooltipContent>
                            </Tooltip>

                            {user.status === 'pending' && (
                              <>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => handleAction(user.username, 'approve')}
                                      className="h-8 w-8 p-0"
                                    >
                                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent className="bg-[#1A1A1A] text-white">
                                    {isRTL ? 'אשר' : 'Approve'}
                                  </TooltipContent>
                                </Tooltip>

                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => handleAction(user.username, 'reject')}
                                      className="h-8 w-8 p-0"
                                    >
                                      <XCircle className="w-4 h-4 text-red-600" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent className="bg-[#1A1A1A] text-white">
                                    {isRTL ? 'דחה' : 'Reject'}
                                  </TooltipContent>
                                </Tooltip>
                              </>
                            )}

                            {user.status === 'active' && user.username !== 'orbenda' && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleAction(user.username, 'suspend')}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Ban className="w-4 h-4 text-orange-600" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent className="bg-[#1A1A1A] text-white">
                                  {isRTL ? 'השעה' : 'Suspend'}
                                </TooltipContent>
                              </Tooltip>
                            )}

                            {user.status === 'suspended' && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleAction(user.username, 'activate')}
                                    className="h-8 w-8 p-0"
                                  >
                                    <UserCheck className="w-4 h-4 text-green-600" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent className="bg-[#1A1A1A] text-white">
                                  {isRTL ? 'הפעל' : 'Activate'}
                                </TooltipContent>
                              </Tooltip>
                            )}

                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => openEditDialog(user.username)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Edit className="w-4 h-4 text-blue-600" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent className="bg-[#1A1A1A] text-white">
                                {isRTL ? 'ערוך' : 'Edit'}
                              </TooltipContent>
                            </Tooltip>

                            {user.username !== 'orbenda' && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => {
                                      setSelectedUser(user.username);
                                      setShowDeleteDialog(true);
                                    }}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent className="bg-[#1A1A1A] text-white">
                                  {isRTL ? 'מחק' : 'Delete'}
                                </TooltipContent>
                              </Tooltip>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
              </Card>
            </TabsContent>

            {/* Analysis & Drills Tab */}
            <TabsContent value="analysis">
              <div className="space-y-8">
                {/* Analysis Items */}
                <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-[#E0E0E0]">
                    <h2 className="text-xl font-semibold text-[#1A1A1A] flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#FDD835]" />
                      {isRTL ? 'ניתוחי משחקים' : 'Match Analysis'}
                      <Badge className="ml-2 bg-blue-500/10 text-blue-700 border-blue-500/20">
                        {allAnalysis.length}
                      </Badge>
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#FFF8E1]">
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'כותרת' : 'Title'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'עונה' : 'Season'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'מועדון' : 'Club'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'קטגוריה' : 'Category'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'תאריך' : 'Date'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold text-center">{isRTL ? 'פעולות' : 'Actions'}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {allAnalysis.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center py-8 text-[#666]">
                              {isRTL ? 'לא נמצאו ניתוחים' : 'No analysis found'}
                            </TableCell>
                          </TableRow>
                        ) : (
                          allAnalysis.map((item) => (
                            <TableRow key={item.id} className="hover:bg-[#FFF8E1]/50">
                              <TableCell className="font-medium text-[#1A1A1A]">{item.title}</TableCell>
                              <TableCell className="text-[#666]">{item.seasonName}</TableCell>
                              <TableCell className="text-[#666]">{item.clubName}</TableCell>
                              <TableCell>
                                <Badge className="bg-purple-500/10 text-purple-700 border-purple-500/20">
                                  {item.category}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-[#666] text-sm">
                                {new Date(item.date).toLocaleDateString(isRTL ? 'he-IL' : 'en-US')}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center justify-center gap-1">
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => {
                                          setSelectedAnalysisId(item.id);
                                          setShowDeleteAnalysisDialog(true);
                                        }}
                                        className="h-8 w-8 p-0"
                                      >
                                        <Trash2 className="w-4 h-4 text-red-600" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent className="bg-[#1A1A1A] text-white">
                                      {isRTL ? 'מחק' : 'Delete'}
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </Card>

                {/* Drills */}
                <Card className="bg-white border-[#FDD835]/30 rounded-[20px] shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-[#E0E0E0]">
                    <h2 className="text-xl font-semibold text-[#1A1A1A] flex items-center gap-2">
                      <Dumbbell className="w-5 h-5 text-[#FDD835]" />
                      {isRTL ? 'תרגילים' : 'Drills'}
                      <Badge className="ml-2 bg-green-500/10 text-green-700 border-green-500/20">
                        {allDrillsList.length}
                      </Badge>
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#FFF8E1]">
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'כותרת' : 'Title'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'עונה' : 'Season'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'מועדון' : 'Club'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'סוג' : 'Type'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold">{isRTL ? 'משך' : 'Duration'}</TableHead>
                          <TableHead className="text-[#1A1A1A] font-semibold text-center">{isRTL ? 'פעולות' : 'Actions'}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {allDrillsList.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center py-8 text-[#666]">
                              {isRTL ? 'לא נמצאו תרגילים' : 'No drills found'}
                            </TableCell>
                          </TableRow>
                        ) : (
                          allDrillsList.map((drill) => (
                            <TableRow key={drill.id} className="hover:bg-[#FFF8E1]/50">
                              <TableCell className="font-medium text-[#1A1A1A]">{drill.title}</TableCell>
                              <TableCell className="text-[#666]">{drill.seasonName}</TableCell>
                              <TableCell className="text-[#666]">{drill.clubName}</TableCell>
                              <TableCell>
                                {drill.videoUrl && (
                                  <Badge className="bg-red-500/10 text-red-700 border-red-500/20">
                                    <Video className="w-3 h-3 mr-1" />
                                    {isRTL ? 'וידאו' : 'Video'}
                                  </Badge>
                                )}
                                {drill.externalLink && !drill.videoUrl && (
                                  <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">
                                    <LinkIcon className="w-3 h-3 mr-1" />
                                    {isRTL ? 'קישור' : 'Link'}
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell className="text-[#666]">{drill.duration || '-'}</TableCell>
                              <TableCell>
                                <div className="flex items-center justify-center gap-1">
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => {
                                          setSelectedDrillId(drill.id);
                                          setShowDeleteDrillDialog(true);
                                        }}
                                        className="h-8 w-8 p-0"
                                      >
                                        <Trash2 className="w-4 h-4 text-red-600" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent className="bg-[#1A1A1A] text-white">
                                      {isRTL ? 'מחק' : 'Delete'}
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Add User Dialog */}
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogContent className="bg-white border-[#FDD835]/30 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#1A1A1A] flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#FDD835]" />
                {translations.addUser[lang]}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="add-username">{translations.username[lang]}</Label>
                <Input
                  id="add-username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className={`bg-white border-[#E0E0E0] ${formErrors.username ? 'border-red-500' : ''}`}
                />
                {formErrors.username && (
                  <p className="text-xs text-red-600">{formErrors.username}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-email">{translations.email[lang]}</Label>
                <Input
                  id="add-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`bg-white border-[#E0E0E0] ${formErrors.email ? 'border-red-500' : ''}`}
                />
                {formErrors.email && (
                  <p className="text-xs text-red-600">{formErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-password">{translations.password[lang]}</Label>
                <div className="relative">
                  <Input
                    id="add-password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className={`bg-white border-[#E0E0E0] ${formErrors.password ? 'border-red-500' : ''} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#1A1A1A]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {formErrors.password && (
                  <p className="text-xs text-red-600">{formErrors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-role">{translations.role[lang]}</Label>
                <Select value={formData.role} onValueChange={(v: any) => setFormData({ ...formData, role: v })}>
                  <SelectTrigger className="bg-white border-[#E0E0E0]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E0E0E0]">
                    <SelectItem value="user">{isRTL ? 'משתמש' : 'User'}</SelectItem>
                    <SelectItem value="admin">{isRTL ? 'מנהל' : 'Admin'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-status">{translations.status[lang]}</Label>
                <Select value={formData.status} onValueChange={(v: any) => setFormData({ ...formData, status: v })}>
                  <SelectTrigger className="bg-white border-[#E0E0E0]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E0E0E0]">
                    <SelectItem value="active">{isRTL ? 'פעיל' : 'Active'}</SelectItem>
                    <SelectItem value="pending">{isRTL ? 'ממתין' : 'Pending'}</SelectItem>
                    <SelectItem value="suspended">{isRTL ? 'מושעה' : 'Suspended'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddDialog(false);
                  resetForm();
                }}
                className="border-[#E0E0E0]"
              >
                {isRTL ? 'ביטול' : 'Cancel'}
              </Button>
              <Button
                onClick={handleAddUser}
                className="bg-[#FDD835] hover:bg-[#FBC02D] text-[#1A1A1A]"
              >
                {isRTL ? 'הוסף' : 'Add'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit User Dialog */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="bg-white border-[#FDD835]/30 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#1A1A1A] flex items-center gap-2">
                <Edit className="w-5 h-5 text-[#FDD835]" />
                {isRTL ? 'ערוך משתמש' : 'Edit User'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>{translations.username[lang]}</Label>
                <Input value={formData.username} disabled className="bg-[#F5F5F5] border-[#E0E0E0]" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-email">{translations.email[lang]}</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`bg-white border-[#E0E0E0] ${formErrors.email ? 'border-red-500' : ''}`}
                />
                {formErrors.email && (
                  <p className="text-xs text-red-600">{formErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-password">
                  {translations.password[lang]}
                  <span className="text-xs text-[#666] ml-2">
                    ({isRTL ? 'השאר ריק אם לא משנה' : 'leave empty to keep current'})
                  </span>
                </Label>
                <div className="relative">
                  <Input
                    id="edit-password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder={isRTL ? 'סיסמה חדשה...' : 'New password...'}
                    className="bg-white border-[#E0E0E0] pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#1A1A1A]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-xs text-[#666] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {isRTL 
                    ? 'השאר את השדה ריק כדי לשמור על הסיסמה הנוכחית'
                    : 'Leave field empty to keep current password'}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-role">{translations.role[lang]}</Label>
                <Select value={formData.role} onValueChange={(v: any) => setFormData({ ...formData, role: v })}>
                  <SelectTrigger className="bg-white border-[#E0E0E0]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E0E0E0]">
                    <SelectItem value="user">{isRTL ? 'משתמש' : 'User'}</SelectItem>
                    <SelectItem value="admin">{isRTL ? 'מנהל' : 'Admin'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-status">{translations.status[lang]}</Label>
                <Select value={formData.status} onValueChange={(v: any) => setFormData({ ...formData, status: v })}>
                  <SelectTrigger className="bg-white border-[#E0E0E0]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E0E0E0]">
                    <SelectItem value="active">{isRTL ? 'פעיל' : 'Active'}</SelectItem>
                    <SelectItem value="pending">{isRTL ? 'ממתין' : 'Pending'}</SelectItem>
                    <SelectItem value="suspended">{isRTL ? 'מושעה' : 'Suspended'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowEditDialog(false);
                  resetForm();
                  setSelectedUser(null);
                }}
                className="border-[#E0E0E0]"
              >
                {isRTL ? 'ביטול' : 'Cancel'}
              </Button>
              <Button
                onClick={handleEditUser}
                className="bg-[#FDD835] hover:bg-[#FBC02D] text-[#1A1A1A]"
              >
                {isRTL ? 'שמור' : 'Save'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View User Dialog */}
        <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
          <DialogContent className="bg-white border-[#FDD835]/30 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#1A1A1A] flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#FDD835]" />
                {isRTL ? 'פרטי משתמש' : 'User Details'}
              </DialogTitle>
            </DialogHeader>
            {selectedUser && (() => {
              const user = getUser(selectedUser);
              if (!user) return null;
              return (
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[#666] mb-1">{translations.username[lang]}</p>
                      <p className="font-medium text-[#1A1A1A]">{user.username}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#666] mb-1">{translations.email[lang]}</p>
                      <p className="font-medium text-[#1A1A1A]">{user.email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#666] mb-1">{translations.role[lang]}</p>
                      {getRoleBadge(user.role)}
                    </div>
                    <div>
                      <p className="text-xs text-[#666] mb-1">{translations.status[lang]}</p>
                      {getStatusBadge(user.status)}
                    </div>
                    <div>
                      <p className="text-xs text-[#666] mb-1">{translations.registered[lang]}</p>
                      <p className="text-sm text-[#1A1A1A]">{formatDate(user.createdAt)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#666] mb-1">{translations.lastLogin[lang]}</p>
                      <p className="text-sm text-[#1A1A1A]">{formatDate(user.lastLogin)}</p>
                    </div>
                  </div>
                  
                  {/* Password Section */}
                  <div className="pt-4 border-t border-[#E0E0E0]">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Key className="w-4 h-4 text-[#FDD835]" />
                        <p className="text-xs text-[#666]">{translations.password[lang]}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowViewPassword(!showViewPassword)}
                        className="h-6 px-2 text-xs"
                      >
                        {showViewPassword ? (
                          <>
                            <EyeOff className="w-3 h-3 mr-1" />
                            {isRTL ? 'הסתר' : 'Hide'}
                          </>
                        ) : (
                          <>
                            <Eye className="w-3 h-3 mr-1" />
                            {isRTL ? 'הצג' : 'Show'}
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-lg p-3">
                      <p className="font-mono text-sm text-[#1A1A1A]">
                        {showViewPassword ? user.password : '••••••••••••'}
                      </p>
                    </div>
                    <p className="text-xs text-[#666] mt-2 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {isRTL
                        ? 'סיסמאות מוצגות כאן למטרות ניהול בלבד. בסביבת ייצור, השתמש בהצפנה.'
                        : 'Passwords shown here for admin purposes only. Use encryption in production.'}
                    </p>
                  </div>

                  {user.approvedBy && (
                    <div className="pt-4 border-t border-[#E0E0E0]">
                      <p className="text-xs text-[#666] mb-1">{isRTL ? 'אושר על ידי' : 'Approved By'}</p>
                      <p className="text-sm text-[#1A1A1A]">{user.approvedBy} - {formatDate(user.approvedAt)}</p>
                    </div>
                  )}
                </div>
              );
            })()}
            <DialogFooter>
              <Button
                onClick={() => setShowViewDialog(false)}
                className="bg-[#FDD835] hover:bg-[#FBC02D] text-[#1A1A1A]"
              >
                {isRTL ? 'סגור' : 'Close'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Action Confirmation Dialog */}
        <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
          <DialogContent className="bg-white border-[#FDD835]/30 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#1A1A1A] flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                {isRTL ? 'אישור פעולה' : 'Confirm Action'}
              </DialogTitle>
              <DialogDescription className="text-[#666]">
                {actionType === 'approve' && (isRTL ? `אשר משתמש ${selectedUser}?` : `Approve user ${selectedUser}?`)}
                {actionType === 'reject' && (isRTL ? `דחה ומחק משתמש ${selectedUser}?` : `Reject and delete user ${selectedUser}?`)}
                {actionType === 'suspend' && (isRTL ? `השעה משתמש ${selectedUser}?` : `Suspend user ${selectedUser}?`)}
                {actionType === 'activate' && (isRTL ? `הפעל מחדש משתמש ${selectedUser}?` : `Activate user ${selectedUser}?`)}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="action-reason">{translations.reason[lang]}</Label>
                <Input
                  id="action-reason"
                  value={actionReason}
                  onChange={(e) => setActionReason(e.target.value)}
                  placeholder={isRTL ? 'הזן סיבה...' : 'Enter reason...'}
                  className="bg-white border-[#E0E0E0]"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowActionDialog(false);
                  setSelectedUser(null);
                  setActionType(null);
                  setActionReason('');
                }}
                className="border-[#E0E0E0]"
              >
                {isRTL ? 'ביטול' : 'Cancel'}
              </Button>
              <Button
                onClick={confirmAction}
                className="bg-[#FDD835] hover:bg-[#FBC02D] text-[#1A1A1A]"
              >
                {isRTL ? 'אשר' : 'Confirm'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Analysis Dialog */}
        <Dialog open={showDeleteAnalysisDialog} onOpenChange={setShowDeleteAnalysisDialog}>
          <DialogContent className="bg-white border-[#FDD835]/30 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#1A1A1A] flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-red-600" />
                {isRTL ? 'מחיקת ניתוח' : 'Delete Analysis'}
              </DialogTitle>
              <DialogDescription className="text-[#666]">
                {isRTL
                  ? 'האם אתה בטוח שברצונך למחוק ניתוח זה? פעולה זו אינה הפיכה!'
                  : 'Are you sure you want to delete this analysis? This action cannot be undone!'}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteAnalysisDialog(false);
                  setSelectedAnalysisId(null);
                }}
                className="border-[#E0E0E0]"
              >
                {isRTL ? 'ביטול' : 'Cancel'}
              </Button>
              <Button
                onClick={handleDeleteAnalysis}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isRTL ? 'מחק' : 'Delete'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Drill Dialog */}
        <Dialog open={showDeleteDrillDialog} onOpenChange={setShowDeleteDrillDialog}>
          <DialogContent className="bg-white border-[#FDD835]/30 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#1A1A1A] flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-red-600" />
                {isRTL ? 'מחיקת תרגיל' : 'Delete Drill'}
              </DialogTitle>
              <DialogDescription className="text-[#666]">
                {isRTL
                  ? 'האם אתה בטוח שברצונך למחוק תרגיל זה? פעולה זו אינה הפיכה!'
                  : 'Are you sure you want to delete this drill? This action cannot be undone!'}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteDrillDialog(false);
                  setSelectedDrillId(null);
                }}
                className="border-[#E0E0E0]"
              >
                {isRTL ? 'ביטול' : 'Cancel'}
              </Button>
              <Button
                onClick={handleDeleteDrill}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isRTL ? 'מחק' : 'Delete'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete User Confirmation Dialog */}
        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <DialogContent className="bg-white border-[#FDD835]/30 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#1A1A1A] flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-red-600" />
                {isRTL ? 'מחיקה סופית' : 'Permanent Deletion'}
              </DialogTitle>
              <DialogDescription className="text-[#666]">
                {isRTL
                  ? `האם אתה בטוח שברצונך למחוק לצמיתות את ${selectedUser}? פעולה זו אינה הפיכה!`
                  : `Are you sure you want to permanently delete ${selectedUser}? This action cannot be undone!`}
              </DialogDescription>
            </DialogHeader>
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {isRTL
                  ? 'כל הנתונים של המשתמש יימחקו לצמיתות מהמערכת.'
                  : 'All user data will be permanently deleted from the system.'}
              </p>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteDialog(false);
                  setSelectedUser(null);
                }}
                className="border-[#E0E0E0]"
              >
                {isRTL ? 'ביטול' : 'Cancel'}
              </Button>
              <Button
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isRTL ? 'מחק לצמיתות' : 'Delete Permanently'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
};
