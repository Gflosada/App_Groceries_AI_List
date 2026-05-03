export interface FavoriteFolder {
  id: string;
  name: string;
  icon: string;
  color: string;
  itemCount: number;
  isShared?: boolean;
  isPinned?: boolean;
  createdAt: Date;
  type: 'custom' | 'smart';
}

export interface FavoriteItem {
  id: string;
  type: 'product' | 'meal' | 'recipe' | 'list';
  name: string;
  image?: string;
  price?: number;
  description?: string;
  savedAt: Date;
  folderIds: string[];
}
