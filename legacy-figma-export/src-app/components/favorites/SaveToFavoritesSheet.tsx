import { useState } from 'react';
import { X, Plus, Check } from 'lucide-react';
import type { FavoriteFolder } from './FavoriteFolder';

interface SaveToFavoritesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  itemType: 'product' | 'meal' | 'recipe' | 'list';
  onSave: (folderIds: string[]) => void;
  onCreateFolder: () => void;
}

const mockFolders: FavoriteFolder[] = [
  { id: '1', name: 'Meal Prep Essentials', icon: '🍱', color: '#5856D6', itemCount: 24, type: 'custom', createdAt: new Date() },
  { id: '2', name: 'Quick Breakfasts', icon: '☀️', color: '#FF9500', itemCount: 18, type: 'custom', createdAt: new Date() },
  { id: '3', name: 'Family Favorites', icon: '👨‍👩‍👧‍👦', color: '#007AFF', itemCount: 32, type: 'custom', createdAt: new Date() },
  { id: '4', name: 'Protein Sources', icon: '💪', color: '#FF2D55', itemCount: 16, type: 'custom', createdAt: new Date() },
];

export function SaveToFavoritesSheet({ isOpen, onClose, itemName, itemType, onSave, onCreateFolder }: SaveToFavoritesSheetProps) {
  const [selectedFolders, setSelectedFolders] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleFolder = (folderId: string) => {
    setSelectedFolders(prev =>
      prev.includes(folderId)
        ? prev.filter(id => id !== folderId)
        : [...prev, folderId]
    );
  };

  const handleSave = () => {
    onSave(selectedFolders);
    setSelectedFolders([]);
  };

  return (
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end"
      onClick={onClose}
    >
      <div
        className="bg-background rounded-t-3xl w-full max-h-[70vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold">Save to Favorites</h2>
            <p className="text-sm text-muted-foreground">{itemName}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <button
            onClick={() => {
              onClose();
              onCreateFolder();
            }}
            className="w-full bg-secondary/50 rounded-2xl p-4 mb-3 flex items-center gap-3 active:scale-[0.98] transition-transform"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Plus className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold">Create New Folder</h3>
              <p className="text-sm text-muted-foreground">Organize your favorites</p>
            </div>
          </button>

          <div className="space-y-2">
            {mockFolders.map((folder) => {
              const isSelected = selectedFolders.includes(folder.id);
              return (
                <button
                  key={folder.id}
                  onClick={() => toggleFolder(folder.id)}
                  className={`w-full rounded-2xl p-4 flex items-center gap-3 transition-all ${
                    isSelected
                      ? 'bg-primary/10 ring-2 ring-primary'
                      : 'bg-card border border-border'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${folder.color}20` }}
                  >
                    <span className="text-2xl">{folder.icon}</span>
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold">{folder.name}</h3>
                    <p className="text-sm text-muted-foreground">{folder.itemCount} items</p>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary-foreground" strokeWidth={3} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 border-t border-border bg-background">
          <button
            onClick={handleSave}
            disabled={selectedFolders.length === 0}
            className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100"
          >
            {selectedFolders.length === 0
              ? 'Select Folders'
              : `Save to ${selectedFolders.length} ${selectedFolders.length === 1 ? 'Folder' : 'Folders'}`}
          </button>
        </div>
      </div>
    </div>
  );
}
