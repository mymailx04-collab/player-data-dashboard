import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Plus, Trash2, Upload, Play, Loader2 } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

export interface VideoItem {
  id: string;
  type: 'file' | 'youtube';
  url: string;
  label: string;
  thumbnail?: string;
  fileName?: string;
}

interface VideoUploadProps {
  videos: VideoItem[];
  onChange: (videos: VideoItem[]) => void;
}

export const VideoUpload: React.FC<VideoUploadProps> = ({ videos, onChange }) => {
  const { isRTL } = useLanguage();
  const [loadingThumbnails, setLoadingThumbnails] = useState<Set<string>>(new Set());

  const extractYouTubeId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/,
      /youtube\.com\/embed\/([^&\s]+)/,
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const handleAddVideo = () => {
    const newVideo: VideoItem = {
      id: `video-${Date.now()}`,
      type: 'youtube',
      url: '',
      label: '',
    };
    onChange([...videos, newVideo]);
  };

  const handleRemoveVideo = (id: string) => {
    onChange(videos.filter(v => v.id !== id));
  };

  const handleVideoChange = (id: string, field: keyof VideoItem, value: string) => {
    const updatedVideos = videos.map(video => {
      if (video.id === id) {
        const updated = { ...video, [field]: value };
        
        // Auto-detect YouTube URL and generate thumbnail
        if (field === 'url' && value) {
          const youtubeId = extractYouTubeId(value);
          if (youtubeId) {
            setLoadingThumbnails(prev => new Set(prev).add(id));
            updated.type = 'youtube';
            updated.thumbnail = `https://img.youtube.com/vi/${youtubeId}/0.jpg`;
            
            // Simulate loading delay
            setTimeout(() => {
              setLoadingThumbnails(prev => {
                const newSet = new Set(prev);
                newSet.delete(id);
                return newSet;
              });
            }, 500);
          }
        }
        
        return updated;
      }
      return video;
    });
    onChange(updatedVideos);
  };

  const handleFileUpload = (id: string, file: File) => {
    if (file && (file.type.startsWith('video/') || file.type === 'video/mp4' || file.type === 'video/mov')) {
      const url = URL.createObjectURL(file);
      const updatedVideos = videos.map(video => 
        video.id === id 
          ? { ...video, type: 'file' as const, url, fileName: file.name, thumbnail: undefined } 
          : video
      );
      onChange(updatedVideos);
    }
  };

  return (
    <div className="space-y-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex items-center justify-between">
        <Label className="text-foreground">
          {isRTL ? 'סרטונים והדגשות' : 'Videos & Highlights'}
        </Label>
        <Button
          type="button"
          onClick={handleAddVideo}
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-gold-hover gap-2"
        >
          <Plus className="w-4 h-4" />
          {isRTL ? 'הוסף סרטון' : 'Add Video'}
        </Button>
      </div>

      <div className="space-y-3">
        {videos.map((video, index) => (
          <Card key={video.id} className="p-4 bg-card border border-border">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                {/* Thumbnail Preview */}
                <div className="flex-shrink-0">
                  {loadingThumbnails.has(video.id) ? (
                    <div className="w-32 h-18 rounded-xl bg-secondary flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
                    </div>
                  ) : video.thumbnail ? (
                    <div className="relative w-32 h-18 rounded-xl overflow-hidden group">
                      <img 
                        src={video.thumbnail} 
                        alt={video.label || `Video ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  ) : video.type === 'file' && video.fileName ? (
                    <div className="w-32 h-18 rounded-xl bg-secondary flex items-center justify-center border border-border">
                      <div className="text-center">
                        <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                        <p className="text-xs text-muted-foreground truncate max-w-[100px]">
                          {video.fileName}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-32 h-18 rounded-xl bg-secondary flex items-center justify-center border border-border">
                      <Upload className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                </div>

                {/* Video Details */}
                <div className="flex-1 space-y-3">
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <Label className="text-muted-foreground mb-1 block">
                        {isRTL ? 'קישור YouTube או העלאת קובץ' : 'YouTube Link or File Upload'}
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          type="text"
                          placeholder={isRTL ? 'https://youtube.com/watch?v=...' : 'https://youtube.com/watch?v=...'}
                          value={video.url}
                          onChange={(e) => handleVideoChange(video.id, 'url', e.target.value)}
                          className="flex-1 bg-input border-border"
                          dir="ltr"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const input = document.createElement('input');
                            input.type = 'file';
                            input.accept = 'video/*';
                            input.onchange = (e) => {
                              const file = (e.target as HTMLInputElement).files?.[0];
                              if (file) handleFileUpload(video.id, file);
                            };
                            input.click();
                          }}
                          className="border-border"
                        >
                          <Upload className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-muted-foreground mb-1 block">
                        {isRTL ? 'תווית (שער, בישול, וכו\')' : 'Label (Goal, Assist, etc.)'}
                      </Label>
                      <Input
                        type="text"
                        placeholder={isRTL ? 'שער - דקה 23' : 'Goal - 23rd minute'}
                        value={video.label}
                        onChange={(e) => handleVideoChange(video.id, 'label', e.target.value)}
                        className="bg-input border-border"
                        dir={isRTL ? 'rtl' : 'ltr'}
                      />
                    </div>
                  </div>
                </div>

                {/* Delete Button */}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveVideo(video.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}

        {videos.length === 0 && (
          <Card className="p-8 bg-secondary border border-border">
            <div className="text-center space-y-2">
              <Play className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">
                {isRTL 
                  ? 'לא נוספו סרטונים עדיין. לחץ על "הוסף סרטון" להתחלה.'
                  : 'No videos added yet. Click "Add Video" to get started.'
                }
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
