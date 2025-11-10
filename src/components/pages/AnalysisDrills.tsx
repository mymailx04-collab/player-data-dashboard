import React, { useState } from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { useData } from '../../lib/DataContext';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Play, Plus, Link as LinkIcon, Edit, Trash2, ChevronDown, ChevronUp, Upload, ExternalLink, Video } from 'lucide-react';
import { InfoTooltip } from '../InfoTooltip';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { Drill } from '../../lib/mockData';
import { toast } from 'sonner@2.0.3';
import { SeasonSelector } from '../SeasonSelector';
import { ClubSelector } from '../ClubSelector';
import { EditModeToggle } from '../EditModeToggle';

export const AnalysisDrills: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { analysisItems, drills, addAnalysisItem, addDrill, updateAnalysisItem, deleteAnalysisItem, updateDrill, deleteDrill, editMode } = useData();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  
  // Analysis Item Dialog State
  const [analysisDialogOpen, setAnalysisDialogOpen] = useState(false);
  const [editingAnalysis, setEditingAnalysis] = useState<any | null>(null);
  const [analysisFormData, setAnalysisFormData] = useState({
    category: '',
    topic: '',
    detail: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    timestamp: '',
    status: 'pending' as 'pending' | 'in-progress' | 'completed',
    hasClip: false
  });
  
  // Linked Drill Dialog State
  const [drillDialogOpen, setDrillDialogOpen] = useState(false);
  const [editingDrill, setEditingDrill] = useState<Drill | null>(null);
  const [selectedAnalysisId, setSelectedAnalysisId] = useState<string>('');
  
  // Delete confirmation states
  const [showDeleteAnalysisDialog, setShowDeleteAnalysisDialog] = useState(false);
  const [deleteAnalysisId, setDeleteAnalysisId] = useState<string>('');
  const [showDeleteDrillDialog, setShowDeleteDrillDialog] = useState(false);
  const [deleteDrillId, setDeleteDrillId] = useState<string>('');
  const [drillFormData, setDrillFormData] = useState({
    drill: '',
    objective: '',
    plan: '',
    resources: '',
    progressNote: '',
    status: 'planned' as 'planned' | 'active' | 'completed',
    videoUrl: '',
    externalLink: '',
    externalLinkTitle: ''
  });

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleSaveAnalysisItem = () => {
    if (!analysisFormData.category || !analysisFormData.topic) {
      toast.error(isRTL ? 'נא למלא שדות חובה' : 'Please fill required fields');
      return;
    }

    if (editingAnalysis) {
      // Update existing analysis
      updateAnalysisItem(editingAnalysis.id, {
        category: analysisFormData.category,
        topic: analysisFormData.topic,
        detail: analysisFormData.detail,
        priority: analysisFormData.priority,
        timestamp: analysisFormData.timestamp || '-',
        status: analysisFormData.status,
        hasClip: analysisFormData.hasClip
      });
      toast.success(isRTL ? '✅ האנליזה עודכנה בהצלחה' : '✅ Analysis item updated successfully');
    } else {
      // Add new analysis
      addAnalysisItem({
        category: analysisFormData.category,
        topic: analysisFormData.topic,
        detail: analysisFormData.detail,
        priority: analysisFormData.priority,
        timestamp: analysisFormData.timestamp || '-',
        status: analysisFormData.status,
        hasClip: analysisFormData.hasClip
      });
      toast.success(isRTL ? '✅ האנליזה נשמרה בהצלחה' : '✅ Analysis item saved successfully');
    }
    
    setAnalysisFormData({
      category: '',
      topic: '',
      detail: '',
      priority: 'medium',
      timestamp: '',
      status: 'pending',
      hasClip: false
    });
    setEditingAnalysis(null);
    setAnalysisDialogOpen(false);
  };

  const openEditAnalysisDialog = (item: any) => {
    setEditingAnalysis(item);
    setAnalysisFormData({
      category: item.category,
      topic: item.topic,
      detail: item.detail,
      priority: item.priority,
      timestamp: item.timestamp,
      status: item.status,
      hasClip: item.hasClip
    });
    setAnalysisDialogOpen(true);
  };

  const handleDeleteAnalysis = (id: string) => {
    setDeleteAnalysisId(id);
    setShowDeleteAnalysisDialog(true);
  };

  const confirmDeleteAnalysis = () => {
    if (deleteAnalysisId) {
      // Check if there's a linked drill
      const linkedDrill = drills.find(drill => drill.linkedAnalysisId === deleteAnalysisId);
      if (linkedDrill) {
        // Delete linked drill first
        deleteDrill(linkedDrill.id);
      }
      deleteAnalysisItem(deleteAnalysisId);
      toast.success(isRTL ? '🗑️ האנליזה נמחקה' : '🗑️ Analysis deleted');
      setShowDeleteAnalysisDialog(false);
      setDeleteAnalysisId('');
    }
  };

  const openAddDrillDialog = (analysisId: string) => {
    setSelectedAnalysisId(analysisId);
    setEditingDrill(null);
    setDrillFormData({
      drill: '',
      objective: '',
      plan: '',
      resources: '',
      progressNote: '',
      status: 'planned',
      videoUrl: '',
      externalLink: '',
      externalLinkTitle: ''
    });
    setDrillDialogOpen(true);
  };

  const openEditDrillDialog = (drill: Drill) => {
    setEditingDrill(drill);
    setSelectedAnalysisId(drill.linkedAnalysisId || '');
    setDrillFormData({
      drill: drill.drill,
      objective: drill.objective,
      plan: drill.plan,
      resources: drill.resources,
      progressNote: drill.progressNote,
      status: drill.status,
      videoUrl: drill.videoUrl || '',
      externalLink: drill.externalLink || '',
      externalLinkTitle: drill.externalLinkTitle || ''
    });
    setDrillDialogOpen(true);
  };

  const handleSaveDrill = () => {
    if (!drillFormData.drill.trim()) {
      toast.error(isRTL ? 'נא למלא שם תרגיל' : 'Please enter drill name');
      return;
    }

    if (editingDrill) {
      // Update existing drill
      updateDrill(editingDrill.id, {
        ...drillFormData,
        videoUrl: drillFormData.videoUrl || undefined,
        externalLink: drillFormData.externalLink || undefined,
        externalLinkTitle: drillFormData.externalLinkTitle || undefined
      });
      toast.success(isRTL ? '✅ התרגיל עודכן בהצלחה' : '✅ Drill updated successfully');
    } else {
      // Add new drill
      addDrill({
        linkedAnalysisId: selectedAnalysisId,
        ...drillFormData,
        videoUrl: drillFormData.videoUrl || undefined,
        externalLink: drillFormData.externalLink || undefined,
        externalLinkTitle: drillFormData.externalLinkTitle || undefined
      });
      
      // Auto-expand the item
      setExpandedItems(prev => new Set(prev).add(selectedAnalysisId));
      toast.success(isRTL ? '✅ התרגיל נוסף בהצלחה' : '✅ Drill added successfully');
    }

    setDrillDialogOpen(false);
  };

  const handleDeleteDrill = (drillId: string) => {
    setDeleteDrillId(drillId);
    setShowDeleteDrillDialog(true);
  };

  const confirmDeleteDrill = () => {
    if (deleteDrillId) {
      deleteDrill(deleteDrillId);
      toast.success(isRTL ? '🗑️ התרגיל נמחק' : '🗑️ Drill deleted');
      setShowDeleteDrillDialog(false);
      setDeleteDrillId('');
    }
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      high: { bg: 'bg-red-500', text: 'text-white', border: 'border-red-500' },
      medium: { bg: 'bg-yellow-500', text: 'text-black', border: 'border-yellow-500' },
      low: { bg: 'bg-green-500', text: 'text-white', border: 'border-green-500' }
    };
    return config[priority as keyof typeof config];
  };

  const getStatusBadge = (status: string) => {
    const config = {
      'pending': { bg: 'bg-gray-500', text: 'text-white', label: isRTL ? 'ממתין' : 'Pending', border: 'border-gray-500' },
      'in-progress': { bg: 'bg-blue-500', text: 'text-white', label: isRTL ? 'בתהליך' : 'In Progress', border: 'border-blue-500' },
      'completed': { bg: 'bg-green-500', text: 'text-white', label: isRTL ? 'הושלם' : 'Completed', border: 'border-green-500' },
      'planned': { bg: 'bg-purple-500', text: 'text-white', label: isRTL ? 'מתוכנן' : 'Planned', border: 'border-purple-500' },
      'active': { bg: 'bg-blue-500', text: 'text-white', label: isRTL ? 'פעיל' : 'Active', border: 'border-blue-500' }
    };
    return config[status as keyof typeof config];
  };

  // Find linked drill for each analysis item
  const getLinkedDrill = (analysisId: string) => {
    return drills.find(drill => drill.linkedAnalysisId === analysisId);
  };

  return (
    <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Season, Club, and Edit Mode Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <SeasonSelector />
          <ClubSelector />
        </div>
        <EditModeToggle />
      </div>

      {/* Edit Mode Indicator */}
      {editMode && (
        <Card className="bg-primary border-primary rounded-[16px] p-4">
          <div className="flex items-center gap-3">
            <Edit className="w-5 h-5 text-primary-foreground" />
            <div>
              <h3 className="text-primary-foreground font-medium">
                {isRTL ? 'מצב עריכה פעיל' : 'Edit Mode Active'}
              </h3>
              <p className="text-primary-foreground/80 text-sm">
                {isRTL 
                  ? 'כעת תוכל לערוך ולמחוק ניתוחים ותרגילים'
                  : 'You can now edit and delete analysis and drills'}
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <h1 className="text-foreground text-xl sm:text-2xl">{t.analysisDrillsTitle}</h1>
        <Dialog open={analysisDialogOpen} onOpenChange={(open) => {
          setAnalysisDialogOpen(open);
          if (!open) {
            setEditingAnalysis(null);
            setAnalysisFormData({
              category: '',
              topic: '',
              detail: '',
              priority: 'medium',
              timestamp: '',
              status: 'pending',
              hasClip: false
            });
          }
        }}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-gold-hover">
              <Plus className="w-4 h-4 mr-2" />
              {t.buttons.addAnalysisItem}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-background border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">
                {editingAnalysis 
                  ? (isRTL ? 'ערוך ניתוח' : 'Edit Analysis')
                  : t.buttons.addAnalysisItem
                }
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {editingAnalysis
                  ? (isRTL ? 'עדכן את פרטי הניתוח' : 'Update analysis details')
                  : (isRTL ? 'הוסף ניתוח חדש למשחק' : 'Add new analysis from match')
                }
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label className="text-foreground">{t.analysisColumns.category} *</Label>
                <Select value={analysisFormData.category} onValueChange={(value) => setAnalysisFormData({ ...analysisFormData, category: value })}>
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue placeholder={isRTL ? 'בחר קטגוריה' : 'Select category'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Attacking">{isRTL ? 'התקפה' : 'Attacking'}</SelectItem>
                    <SelectItem value="Defending">{isRTL ? 'הגנה' : 'Defending'}</SelectItem>
                    <SelectItem value="Technical">{isRTL ? 'טכני' : 'Technical'}</SelectItem>
                    <SelectItem value="Tactical">{isRTL ? 'טקטי' : 'Tactical'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">{t.analysisColumns.topic} *</Label>
                <Input 
                  value={analysisFormData.topic}
                  onChange={(e) => setAnalysisFormData({ ...analysisFormData, topic: e.target.value })}
                  placeholder={isRTL ? 'נושא האנליזה' : 'Analysis topic'} 
                  dir={isRTL ? 'rtl' : 'ltr'} 
                  className="bg-input border-border text-foreground" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">{t.analysisColumns.detail}</Label>
                <Textarea 
                  value={analysisFormData.detail}
                  onChange={(e) => setAnalysisFormData({ ...analysisFormData, detail: e.target.value })}
                  placeholder={isRTL ? 'פרטים נוספים' : 'Additional details'} 
                  dir={isRTL ? 'rtl' : 'ltr'} 
                  className="bg-input border-border text-foreground" 
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">{t.analysisColumns.priority}</Label>
                  <Select value={analysisFormData.priority} onValueChange={(value: 'high' | 'medium' | 'low') => setAnalysisFormData({ ...analysisFormData, priority: value })}>
                    <SelectTrigger className="bg-input border-border text-foreground">
                      <SelectValue placeholder={isRTL ? 'בחר עדיפות' : 'Select priority'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">{isRTL ? 'גבוה' : 'High'}</SelectItem>
                      <SelectItem value="medium">{isRTL ? 'בינוני' : 'Medium'}</SelectItem>
                      <SelectItem value="low">{isRTL ? 'נמוך' : 'Low'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">{t.analysisColumns.timestamp}</Label>
                  <Input 
                    value={analysisFormData.timestamp}
                    onChange={(e) => setAnalysisFormData({ ...analysisFormData, timestamp: e.target.value })}
                    placeholder="23:45" 
                    dir="ltr" 
                    className="bg-input border-border text-foreground" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">{t.analysisColumns.status}</Label>
                <Select value={analysisFormData.status} onValueChange={(value: 'pending' | 'in-progress' | 'completed') => setAnalysisFormData({ ...analysisFormData, status: value })}>
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">{isRTL ? 'ממתין' : 'Pending'}</SelectItem>
                    <SelectItem value="in-progress">{isRTL ? 'בתהליך' : 'In Progress'}</SelectItem>
                    <SelectItem value="completed">{isRTL ? 'הושלם' : 'Completed'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button onClick={handleSaveAnalysisItem} className="bg-primary text-primary-foreground hover:bg-gold-hover w-full">
                {editingAnalysis 
                  ? (isRTL ? 'עדכן ניתוח' : 'Update Analysis')
                  : (isRTL ? 'שמור אנליזה' : 'Save Analysis')
                }
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Analysis & Linked Drills */}
      <div className="space-y-3">
        {analysisItems.map((item) => {
          const priorityConfig = getPriorityBadge(item.priority);
          const statusConfig = getStatusBadge(item.status);
          const linkedDrill = getLinkedDrill(item.id);
          const isExpanded = expandedItems.has(item.id);
          const drillStatusConfig = linkedDrill ? getStatusBadge(linkedDrill.status) : null;

          return (
            <Card key={item.id} className="bg-card border border-border rounded-[16px] overflow-hidden">
              {/* Analysis Row */}
              <div className="p-3 sm:p-4 hover:bg-secondary transition-colors">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                  <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-5 gap-3 sm:gap-4">
                    {/* Category & Topic */}
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="bg-primary text-primary-foreground border-primary">
                          {item.category}
                        </Badge>
                        {item.hasClip && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 w-6 p-0 text-primary hover:text-primary"
                          >
                            <Play className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                      <h3 className="text-foreground font-medium">{item.topic}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                    </div>

                    {/* Priority */}
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{t.analysisColumns.priority}</p>
                      <Badge className={`${priorityConfig.bg} ${priorityConfig.text} border ${priorityConfig.border}`}>
                        {isRTL 
                          ? (item.priority === 'high' ? 'גבוה' : item.priority === 'medium' ? 'בינוני' : 'נמוך')
                          : item.priority
                        }
                      </Badge>
                    </div>

                    {/* Status */}
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{t.analysisColumns.status}</p>
                      <Badge className={`${statusConfig.bg} ${statusConfig.text} border ${statusConfig.border}`}>
                        {statusConfig.label}
                      </Badge>
                    </div>

                    {/* Timestamp */}
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{t.analysisColumns.timestamp}</p>
                      <p className="text-foreground" dir="ltr">{item.timestamp}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {editMode && (
                      <>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEditAnalysisDialog(item)}
                          className="text-primary hover:text-primary"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteAnalysis(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                    {!linkedDrill && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openAddDrillDialog(item.id)}
                        className="text-primary border-primary hover:bg-secondary dark:hover:bg-[#3E3D45]"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        {isRTL ? 'הוסף תרגיל' : 'Add Drill'}
                      </Button>
                    )}
                    {linkedDrill && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toggleExpanded(item.id)}
                        className="text-primary hover:text-primary"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Linked Drill Row (Collapsible) */}
              {linkedDrill && (
                <Collapsible open={isExpanded}>
                  <CollapsibleContent>
                    <div className="border-t border-border bg-secondary/30 p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <LinkIcon className="w-4 h-4 text-primary" />
                          <h4 className="text-foreground font-medium">{isRTL ? 'תרגיל מקושר' : 'Linked Drill'}</h4>
                        </div>
                        {editMode && (
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => openEditDrillDialog(linkedDrill)}
                              className="text-primary hover:text-primary"
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              {isRTL ? 'ערוך' : 'Edit'}
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteDrill(linkedDrill.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pl-6" style={{ borderLeft: isRTL ? 'none' : '2px solid var(--primary)', borderRight: isRTL ? '2px solid var(--primary)' : 'none' }}>
                        {/* Drill Name */}
                        <div className="md:col-span-2">
                          <p className="text-xs text-muted-foreground mb-1">{t.drillColumns.drill}</p>
                          <p className="text-foreground font-medium">{linkedDrill.drill}</p>
                          <p className="text-sm text-muted-foreground mt-1">{linkedDrill.objective}</p>
                        </div>

                        {/* Plan */}
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">{t.drillColumns.plan}</p>
                          <p className="text-foreground text-sm">{linkedDrill.plan}</p>
                        </div>

                        {/* Status */}
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">{t.drillColumns.status}</p>
                          {drillStatusConfig && (
                            <Badge className={`${drillStatusConfig.bg} ${drillStatusConfig.text} border ${drillStatusConfig.border}`}>
                              {drillStatusConfig.label}
                            </Badge>
                          )}
                        </div>

                        {/* Resources */}
                        <div className="md:col-span-2">
                          <p className="text-xs text-muted-foreground mb-1">{t.drillColumns.resources}</p>
                          <p className="text-foreground text-sm">{linkedDrill.resources}</p>
                        </div>

                        {/* Progress */}
                        <div className="md:col-span-2">
                          <p className="text-xs text-muted-foreground mb-1">{t.drillColumns.progressNote}</p>
                          <p className="text-foreground text-sm">{linkedDrill.progressNote}</p>
                        </div>

                        {/* Video & External Link Section */}
                        {(linkedDrill.videoUrl || linkedDrill.externalLink) && (
                          <div className="md:col-span-4 mt-4 pt-4 border-t border-border">
                            <p className="text-xs text-muted-foreground mb-3">{t.drillColumns.media}</p>
                            <div className="flex flex-wrap gap-3">
                              {/* Video Link */}
                              {linkedDrill.videoUrl && (
                                <div className="flex-1 min-w-[200px]">
                                  <div className="bg-secondary border border-border rounded-xl p-4 hover:border-primary transition-colors">
                                    <div className="flex items-start gap-3">
                                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Video className="w-6 h-6 text-primary-foreground" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <p className="text-foreground text-sm font-medium mb-1">
                                          {linkedDrill.videoType === 'youtube' ? 'YouTube Video' : t.drillColumns.video}
                                        </p>
                                        <Button 
                                          size="sm" 
                                          variant="ghost" 
                                          className="text-primary hover:text-primary h-auto p-0"
                                          onClick={() => window.open(linkedDrill.videoUrl, '_blank')}
                                        >
                                          <Play className="w-3 h-3 mr-1" />
                                          {t.drillColumns.watchVideo}
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* External Link */}
                              {linkedDrill.externalLink && (
                                <div className="flex-1 min-w-[200px]">
                                  <div className="bg-secondary border border-border rounded-xl p-4 hover:border-primary transition-colors">
                                    <div className="flex items-start gap-3">
                                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                                        <ExternalLink className="w-6 h-6 text-primary-foreground" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <p className="text-foreground text-sm font-medium mb-1">
                                          {linkedDrill.externalLinkTitle || t.drillColumns.externalLink}
                                        </p>
                                        <Button 
                                          size="sm" 
                                          variant="ghost" 
                                          className="text-primary hover:text-primary h-auto p-0"
                                          onClick={() => window.open(linkedDrill.externalLink, '_blank')}
                                        >
                                          <ExternalLink className="w-3 h-3 mr-1" />
                                          {t.drillColumns.viewResource}
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              )}
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {analysisItems.length === 0 && (
        <Card className="p-12 text-center rounded-[20px] bg-card border border-border">
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
              <Plus className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-foreground">
              {isRTL ? 'אין פריטי אנליזה עדיין' : 'No Analysis Items Yet'}
            </h3>
            <p className="text-muted-foreground">
              {isRTL 
                ? 'התחל בהוספת אנליזות למשחקים. תוכל לקשר תרגילים לכל אנליזה לשיפור.'
                : 'Start adding analysis items from matches. You can link drills to each analysis for improvement.'
              }
            </p>
          </div>
        </Card>
      )}

      {/* Add/Edit Drill Dialog */}
      <Dialog open={drillDialogOpen} onOpenChange={(open) => {
        setDrillDialogOpen(open);
        if (!open) {
          setEditingDrill(null);
          setDrillFormData({
            drill: '',
            objective: '',
            plan: '',
            resources: '',
            progressNote: '',
            status: 'planned',
            videoUrl: '',
            externalLink: '',
            externalLinkTitle: ''
          });
        }
      }}>
        <DialogContent className="max-w-2xl bg-background border-border max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              {editingDrill 
                ? (isRTL ? 'ערוך תרגיל' : 'Edit Drill')
                : (isRTL ? 'הוסף תרגיל מקושר' : 'Add Linked Drill')
              }
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {editingDrill
                ? (isRTL ? 'עדכן את פרטי התרגיל' : 'Update drill details')
                : (isRTL ? 'צור תרגיל חדש מקושר לניתוח' : 'Create new drill linked to analysis')
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            {/* Drill Name */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.drill} *</Label>
              <Input 
                value={drillFormData.drill}
                onChange={(e) => setDrillFormData({ ...drillFormData, drill: e.target.value })}
                placeholder={isRTL ? 'שם התרגיל' : 'Drill name'}
                dir={isRTL ? 'rtl' : 'ltr'}
                className="bg-input border-border text-foreground"
              />
            </div>

            {/* Objective */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.objective}</Label>
              <Textarea 
                value={drillFormData.objective}
                onChange={(e) => setDrillFormData({ ...drillFormData, objective: e.target.value })}
                placeholder={isRTL ? 'מטרת התרגיל' : 'Drill objective'}
                dir={isRTL ? 'rtl' : 'ltr'}
                className="bg-input border-border text-foreground"
              />
            </div>

            {/* Plan */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.plan}</Label>
              <Input 
                value={drillFormData.plan}
                onChange={(e) => setDrillFormData({ ...drillFormData, plan: e.target.value })}
                placeholder={isRTL ? 'תכנית אימון' : 'Training plan'}
                dir={isRTL ? 'rtl' : 'ltr'}
                className="bg-input border-border text-foreground"
              />
            </div>

            {/* Resources */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.resources}</Label>
              <Input 
                value={drillFormData.resources}
                onChange={(e) => setDrillFormData({ ...drillFormData, resources: e.target.value })}
                placeholder={isRTL ? 'משאבים נדרשים' : 'Required resources'}
                dir={isRTL ? 'rtl' : 'ltr'}
                className="bg-input border-border text-foreground"
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.status}</Label>
              <Select value={drillFormData.status} onValueChange={(value: 'planned' | 'active' | 'completed') => setDrillFormData({ ...drillFormData, status: value })}>
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planned">{isRTL ? 'מתוכנן' : 'Planned'}</SelectItem>
                  <SelectItem value="active">{isRTL ? 'פעיל' : 'Active'}</SelectItem>
                  <SelectItem value="completed">{isRTL ? 'הושלם' : 'Completed'}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Progress Note */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.progressNote}</Label>
              <Textarea 
                value={drillFormData.progressNote}
                onChange={(e) => setDrillFormData({ ...drillFormData, progressNote: e.target.value })}
                placeholder={isRTL ? 'הערות התקדמות' : 'Progress notes'}
                dir={isRTL ? 'rtl' : 'ltr'}
                className="bg-input border-border text-foreground"
              />
            </div>

            {/* Video URL */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.video}</Label>
              <Input 
                value={drillFormData.videoUrl}
                onChange={(e) => setDrillFormData({ ...drillFormData, videoUrl: e.target.value })}
                placeholder="https://youtube.com/..."
                dir="ltr"
                className="bg-input border-border text-foreground"
              />
            </div>

            {/* External Link */}
            <div className="space-y-2">
              <Label className="text-foreground">{t.drillColumns.externalLink}</Label>
              <Input 
                value={drillFormData.externalLink}
                onChange={(e) => setDrillFormData({ ...drillFormData, externalLink: e.target.value })}
                placeholder="https://..."
                dir="ltr"
                className="bg-input border-border text-foreground"
              />
            </div>

            {/* External Link Title */}
            <div className="space-y-2">
              <Label className="text-foreground">{isRTL ? 'כותרת הקישור' : 'Link Title'}</Label>
              <Input 
                value={drillFormData.externalLinkTitle}
                onChange={(e) => setDrillFormData({ ...drillFormData, externalLinkTitle: e.target.value })}
                placeholder={isRTL ? 'שם הקישור החיצוני' : 'External link name'}
                dir={isRTL ? 'rtl' : 'ltr'}
                className="bg-input border-border text-foreground"
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setDrillDialogOpen(false)} className="bg-secondary text-foreground hover:bg-[#E0E0E0] dark:hover:bg-[#4A4952]">
              {isRTL ? 'ביטול' : 'Cancel'}
            </Button>
            <Button onClick={handleSaveDrill} className="bg-primary text-primary-foreground hover:bg-gold-hover">
              {editingDrill ? (isRTL ? 'עדכן תרגיל' : 'Update Drill') : (isRTL ? 'הוסף תרגיל' : 'Add Drill')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Analysis Confirmation Dialog */}
      <Dialog open={showDeleteAnalysisDialog} onOpenChange={setShowDeleteAnalysisDialog}>
        <DialogContent className="bg-background border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-destructive" />
              {isRTL ? 'מחיקת ניתוח' : 'Delete Analysis'}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {(() => {
                const linkedDrill = drills.find(drill => drill.linkedAnalysisId === deleteAnalysisId);
                if (linkedDrill) {
                  return isRTL
                    ? 'האם אתה בטוח שברצונך למחוק ניתוח זה? התרגיל המקושר אליו גם ימחק. פעולה זו אינה הפיכה!'
                    : 'Are you sure you want to delete this analysis? The linked drill will also be deleted. This action cannot be undone!';
                }
                return isRTL
                  ? 'האם אתה בטוח שברצונך למחוק ניתוח זה? פעולה זו אינה הפיכה!'
                  : 'Are you sure you want to delete this analysis? This action cannot be undone!';
              })()}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteAnalysisDialog(false)}
              className="bg-secondary text-foreground hover:bg-[#E0E0E0] dark:hover:bg-[#4A4952]"
            >
              {isRTL ? 'ביטול' : 'Cancel'}
            </Button>
            <Button
              onClick={confirmDeleteAnalysis}
              className="bg-destructive text-destructive-foreground hover:bg-red-700"
            >
              {isRTL ? 'מחק' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Drill Confirmation Dialog */}
      <Dialog open={showDeleteDrillDialog} onOpenChange={setShowDeleteDrillDialog}>
        <DialogContent className="bg-background border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-destructive" />
              {isRTL ? 'מחיקת תרגיל' : 'Delete Drill'}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {isRTL
                ? 'האם א��ה בטוח שברצונך למחוק תרגיל זה? פעולה זו אינה הפיכה!'
                : 'Are you sure you want to delete this drill? This action cannot be undone!'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDrillDialog(false)}
              className="bg-secondary text-foreground hover:bg-[#E0E0E0] dark:hover:bg-[#4A4952]"
            >
              {isRTL ? 'ביטול' : 'Cancel'}
            </Button>
            <Button
              onClick={confirmDeleteDrill}
              className="bg-destructive text-destructive-foreground hover:bg-red-700"
            >
              {isRTL ? 'מחק' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
