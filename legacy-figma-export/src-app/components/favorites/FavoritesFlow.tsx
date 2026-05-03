import { useState } from 'react';
import { FavoritesHub } from './FavoritesHub';
import { CreateFolderSheet } from './CreateFolderSheet';
import { FolderDetail } from './FolderDetail';
import { SaveToFavoritesSheet } from './SaveToFavoritesSheet';
import { ManageFavoritesMode } from './ManageFavoritesMode';
import { SharedFolderView } from './SharedFolderView';
import { toast } from 'sonner';

type Screen = 'hub' | 'folder-detail' | 'manage' | 'shared';

export function FavoritesFlow() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('hub');
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showSaveToFavorites, setShowSaveToFavorites] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState<{
    id: string;
    name: string;
    icon: string;
    color: string;
    isPinned?: boolean;
    isShared?: boolean;
  } | null>(null);

  const handleCreateFolder = (folder: { name: string; icon: string; color: string }) => {
    setShowCreateFolder(false);
    toast.success('Folder created!', {
      description: `"${folder.name}" has been added to your favorites`,
    });
  };

  const handleFolderClick = (folderId: string) => {
    // Mock folder data
    const folderData = {
      id: folderId,
      name: 'Meal Prep Essentials',
      icon: '🍱',
      color: '#5856D6',
      isPinned: true,
      isShared: false,
    };
    setSelectedFolder(folderData);
    setCurrentScreen('folder-detail');
  };

  const handleSaveToFavorites = (folderIds: string[]) => {
    setShowSaveToFavorites(false);
    toast.success('Saved to favorites!', {
      description: `Added to ${folderIds.length} ${folderIds.length === 1 ? 'folder' : 'folders'}`,
    });
  };

  const handleTogglePin = (folderId: string) => {
    toast.success('Folder pinned!');
  };

  const handleEditFolder = (folderId: string) => {
    toast('Edit folder', {
      description: 'Folder editing coming soon',
    });
  };

  const handleDeleteFolder = (folderId: string) => {
    toast.success('Folder deleted');
    setCurrentScreen('hub');
  };

  const handleShareFolder = (folderId: string) => {
    setCurrentScreen('shared');
  };

  return (
    <>
      {currentScreen === 'hub' && (
        <FavoritesHub
          onCreateFolder={() => setShowCreateFolder(true)}
          onFolderClick={handleFolderClick}
          onManageFolders={() => setCurrentScreen('manage')}
        />
      )}

      {currentScreen === 'folder-detail' && selectedFolder && (
        <FolderDetail
          folderId={selectedFolder.id}
          folderName={selectedFolder.name}
          folderIcon={selectedFolder.icon}
          folderColor={selectedFolder.color}
          isPinned={selectedFolder.isPinned}
          isShared={selectedFolder.isShared}
          onBack={() => setCurrentScreen('hub')}
        />
      )}

      {currentScreen === 'manage' && (
        <ManageFavoritesMode
          onBack={() => setCurrentScreen('hub')}
          onEditFolder={handleEditFolder}
          onDeleteFolder={handleDeleteFolder}
          onTogglePin={handleTogglePin}
          onShareFolder={handleShareFolder}
        />
      )}

      {currentScreen === 'shared' && selectedFolder && (
        <SharedFolderView
          folderName={selectedFolder.name}
          folderIcon={selectedFolder.icon}
          folderColor={selectedFolder.color}
          onBack={() => setCurrentScreen('manage')}
        />
      )}

      <CreateFolderSheet
        isOpen={showCreateFolder}
        onClose={() => setShowCreateFolder(false)}
        onSave={handleCreateFolder}
      />

      <SaveToFavoritesSheet
        isOpen={showSaveToFavorites}
        onClose={() => setShowSaveToFavorites(false)}
        itemName="Organic Chicken Breast"
        itemType="product"
        onSave={handleSaveToFavorites}
        onCreateFolder={() => {
          setShowSaveToFavorites(false);
          setShowCreateFolder(true);
        }}
      />
    </>
  );
}
