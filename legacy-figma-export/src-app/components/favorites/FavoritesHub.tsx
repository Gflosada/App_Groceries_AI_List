import { useState } from 'react';
import { Plus, Star, Clock, DollarSign, Heart, TrendingUp, Users, ChevronRight, MoreVertical } from 'lucide-react';
import type { FavoriteFolder } from './FavoriteFolder';

interface FavoritesHubProps {
  onCreateFolder: () => void;
  onFolderClick: (folderId: string) => void;
  onManageFolders: () => void;
}

const smartFolders: FavoriteFolder[] = [
  { id: 'most-bought', name: 'Most Bought', icon: '🔥', color: '#FF9500', itemCount: 12, type: 'smart', createdAt: new Date() },
  { id: 'healthy', name: 'Healthy Choices', icon: '🥗', color: '#34C759', itemCount: 8, type: 'smart', createdAt: new Date() },
  { id: 'budget', name: 'Budget Items', icon: '💰', color: '#FFD60A', itemCount: 15, type: 'smart', createdAt: new Date() },
  { id: 'reorder', name: 'Reorder Soon', icon: '⏰', color: '#FF3B30', itemCount: 5, type: 'smart', createdAt: new Date() },
];

const mockFolders: FavoriteFolder[] = [
  { id: '1', name: 'Meal Prep Essentials', icon: '🍱', color: '#5856D6', itemCount: 24, isPinned: true, type: 'custom', createdAt: new Date() },
  { id: '2', name: 'Quick Breakfasts', icon: '☀️', color: '#FF9500', itemCount: 18, type: 'custom', createdAt: new Date() },
  { id: '3', name: 'Family Favorites', icon: '👨‍👩‍👧‍👦', color: '#007AFF', itemCount: 32, isShared: true, type: 'custom', createdAt: new Date() },
  { id: '4', name: 'Protein Sources', icon: '💪', color: '#FF2D55', itemCount: 16, type: 'custom', createdAt: new Date() },
];

export function FavoritesHub({ onCreateFolder, onFolderClick, onManageFolders }: FavoritesHubProps) {
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background z-10 pt-safe pb-4 px-4 border-b border-border">
        <div className="flex items-center justify-between mb-1 mt-2">
          <div className="flex items-center gap-3">
            <div className="bg-destructive/10 text-destructive w-12 h-12 rounded-2xl flex items-center justify-center">
              <Heart className="w-6 h-6" fill="currentColor" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Favorites</h1>
              <p className="text-muted-foreground text-sm">{mockFolders.length + smartFolders.length} collections</p>
            </div>
          </div>
          <button
            onClick={onManageFolders}
            className="text-sm font-medium text-primary"
          >
            Manage
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-20">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Smart Folders</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {smartFolders.map((folder) => (
            <button
              key={folder.id}
              onClick={() => onFolderClick(folder.id)}
              className="bg-card rounded-2xl p-4 border border-border active:scale-[0.98] transition-transform text-left"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                style={{ backgroundColor: `${folder.color}20` }}
              >
                <span className="text-2xl">{folder.icon}</span>
              </div>
              <h3 className="font-semibold mb-1 text-sm">{folder.name}</h3>
              <p className="text-xs text-muted-foreground">{folder.itemCount} items</p>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">My Folders</h2>
          <button
            onClick={onCreateFolder}
            className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-90 transition-transform"
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>

        {mockFolders.length === 0 ? (
          <div className="bg-card rounded-2xl p-6 text-center border border-border">
            <div className="text-4xl mb-3">📁</div>
            <h3 className="font-medium mb-1">No folders yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create folders to organize your favorites
            </p>
            <button
              onClick={onCreateFolder}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium active:scale-95 transition-transform"
            >
              Create Folder
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {mockFolders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => onFolderClick(folder.id)}
                className="w-full bg-card rounded-2xl p-4 border border-border active:scale-[0.98] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${folder.color}20` }}
                  >
                    <span className="text-2xl">{folder.icon}</span>
                  </div>
                  <div className="flex-1 text-left">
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
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 border border-primary/20">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <h3 className="font-semibold mb-1">Pro Tip</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Save items to multiple folders and share them with family members for collaborative shopping.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
