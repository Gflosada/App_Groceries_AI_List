import { useState } from 'react';
import { ChevronLeft, Star, Edit3, Trash2, Users, Share2 } from 'lucide-react';
import type { FavoriteFolder } from './FavoriteFolder';

interface ManageFavoritesModeProps {
  onBack: () => void;
  onEditFolder: (folderId: string) => void;
  onDeleteFolder: (folderId: string) => void;
  onTogglePin: (folderId: string) => void;
  onShareFolder: (folderId: string) => void;
}

const mockFolders: FavoriteFolder[] = [
  { id: '1', name: 'Meal Prep Essentials', icon: '🍱', color: '#5856D6', itemCount: 24, isPinned: true, type: 'custom', createdAt: new Date() },
  { id: '2', name: 'Quick Breakfasts', icon: '☀️', color: '#FF9500', itemCount: 18, type: 'custom', createdAt: new Date() },
  { id: '3', name: 'Family Favorites', icon: '👨‍👩‍👧‍👦', color: '#007AFF', itemCount: 32, isShared: true, type: 'custom', createdAt: new Date() },
  { id: '4', name: 'Protein Sources', icon: '💪', color: '#FF2D55', itemCount: 16, type: 'custom', createdAt: new Date() },
];

export function ManageFavoritesMode({
  onBack,
  onEditFolder,
  onDeleteFolder,
  onTogglePin,
  onShareFolder,
}: ManageFavoritesModeProps) {
  const [selectedFolders, setSelectedFolders] = useState<string[]>([]);

  const toggleFolder = (folderId: string) => {
    setSelectedFolders(prev =>
      prev.includes(folderId)
        ? prev.filter(id => id !== folderId)
        : [...prev, folderId]
    );
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background z-10 pt-safe pb-4 px-4 border-b border-border">
        <div className="flex items-center justify-between mb-1 mt-2">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-semibold">Manage Folders</h1>
              <p className="text-xs text-muted-foreground">{mockFolders.length} folders</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="text-sm font-medium text-primary"
          >
            Done
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-20">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 mb-4 border border-primary/20">
          <div className="flex items-start gap-3">
            <div className="text-2xl">✏️</div>
            <div>
              <h3 className="font-semibold mb-1">Edit Mode</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Tap folders to edit, delete, pin, or share them with others.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {mockFolders.map((folder) => (
            <div
              key={folder.id}
              className="bg-card rounded-2xl p-4 border border-border"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${folder.color}20` }}
                >
                  <span className="text-2xl">{folder.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{folder.name}</h3>
                    {folder.isPinned && (
                      <Star className="w-4 h-4 text-primary fill-primary" />
                    )}
                    {folder.isShared && (
                      <Users className="w-4 h-4 text-chart-2" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{folder.itemCount} items</p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <button
                  onClick={() => onTogglePin(folder.id)}
                  className={`py-2 rounded-xl flex flex-col items-center gap-1 active:scale-95 transition-all ${
                    folder.isPinned ? 'bg-primary/20 text-primary' : 'bg-secondary text-foreground'
                  }`}
                >
                  <Star className={`w-4 h-4 ${folder.isPinned ? 'fill-current' : ''}`} />
                  <span className="text-xs font-medium">{folder.isPinned ? 'Pinned' : 'Pin'}</span>
                </button>

                <button
                  onClick={() => onEditFolder(folder.id)}
                  className="py-2 rounded-xl bg-secondary flex flex-col items-center gap-1 active:scale-95 transition-transform"
                >
                  <Edit3 className="w-4 h-4" />
                  <span className="text-xs font-medium">Edit</span>
                </button>

                <button
                  onClick={() => onShareFolder(folder.id)}
                  className={`py-2 rounded-xl flex flex-col items-center gap-1 active:scale-95 transition-all ${
                    folder.isShared ? 'bg-chart-2/20 text-chart-2' : 'bg-secondary text-foreground'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                  <span className="text-xs font-medium">Share</span>
                </button>

                <button
                  onClick={() => onDeleteFolder(folder.id)}
                  className="py-2 rounded-xl bg-destructive/10 text-destructive flex flex-col items-center gap-1 active:scale-95 transition-transform"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="text-xs font-medium">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
