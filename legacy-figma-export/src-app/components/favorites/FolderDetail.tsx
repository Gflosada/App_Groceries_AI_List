import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, MoreVertical, Grid, List as ListIcon, Filter, Share2, Star, Edit3, Trash2 } from 'lucide-react';
import type { FavoriteItem } from './FavoriteFolder';

interface FolderDetailProps {
  folderId: string;
  folderName: string;
  folderIcon: string;
  folderColor: string;
  isPinned?: boolean;
  isShared?: boolean;
  onBack: () => void;
}

const mockItems: FavoriteItem[] = [
  {
    id: '1',
    type: 'product',
    name: 'Organic Chicken Breast',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80',
    price: 8.99,
    savedAt: new Date(),
    folderIds: ['1'],
  },
  {
    id: '2',
    type: 'meal',
    name: 'Salmon with Quinoa',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
    description: 'High protein, omega-3 rich',
    savedAt: new Date(),
    folderIds: ['1'],
  },
  {
    id: '3',
    type: 'recipe',
    name: 'Buddha Bowl',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    description: '30 min prep • Vegetarian',
    savedAt: new Date(),
    folderIds: ['1'],
  },
  {
    id: '4',
    type: 'product',
    name: 'Fresh Broccoli',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80',
    price: 2.99,
    savedAt: new Date(),
    folderIds: ['1'],
  },
];

export function FolderDetail({ folderId, folderName, folderIcon, folderColor, isPinned, isShared, onBack }: FolderDetailProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterType, setFilterType] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        setScrollY(scrollContainerRef.current.scrollTop);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const headerOpacity = Math.max(0, 1 - scrollY / 100);
  const headerScale = Math.max(0.7, 1 - scrollY / 200);

  const filteredItems = filterType
    ? mockItems.filter(item => item.type === filterType)
    : mockItems;

  const itemTypes = [
    { id: null, label: 'All', count: mockItems.length },
    { id: 'product', label: 'Products', count: mockItems.filter(i => i.type === 'product').length },
    { id: 'meal', label: 'Meals', count: mockItems.filter(i => i.type === 'meal').length },
    { id: 'recipe', label: 'Recipes', count: mockItems.filter(i => i.type === 'recipe').length },
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-10 pt-safe pb-3 px-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div
              className="transition-all duration-300"
              style={{
                transform: `scale(${headerScale})`,
                opacity: headerOpacity,
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${folderColor}20` }}
                >
                  <span className="text-xl">{folderIcon}</span>
                </div>
                <div>
                  <h1 className="text-lg font-semibold">{folderName}</h1>
                  <p className="text-xs text-muted-foreground">{mockItems.length} items</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex gap-2 mb-3">
          <button
            onClick={() => setViewMode('grid')}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
            }`}
          >
            <ListIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {itemTypes.map((type) => (
            <button
              key={type.id || 'all'}
              onClick={() => setFilterType(type.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all flex-shrink-0 ${
                filterType === type.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground'
              }`}
            >
              {type.label} ({type.count})
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 py-4 pb-20">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">{folderIcon}</div>
            <h3 className="font-medium mb-1">No items yet</h3>
            <p className="text-muted-foreground text-sm">
              Start adding favorites to this folder
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-card rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full aspect-square object-cover bg-secondary"
                  />
                )}
                <div className="p-3">
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-xs font-medium text-primary uppercase tracking-wide">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-medium text-sm mb-1 line-clamp-2">{item.name}</h3>
                  {item.price && (
                    <p className="font-semibold">${item.price.toFixed(2)}</p>
                  )}
                  {item.description && (
                    <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-card rounded-2xl p-3 border border-border active:scale-[0.98] transition-transform flex gap-3"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover bg-secondary flex-shrink-0"
                  />
                )}
                <div className="flex-1">
                  <span className="text-xs font-medium text-primary uppercase tracking-wide">
                    {item.type}
                  </span>
                  <h3 className="font-medium mb-1">{item.name}</h3>
                  {item.price && (
                    <p className="font-semibold text-sm">${item.price.toFixed(2)}</p>
                  )}
                  {item.description && (
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
