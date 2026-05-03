import { ChevronLeft, Plus, Search, Check, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface PantryItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  expiresIn?: number;
}

interface PantryManagementProps {
  onBack: () => void;
}

const mockPantryItems: PantryItem[] = [
  { id: '1', name: 'Olive Oil', category: 'Oils & Vinegars', quantity: '1 bottle', expiresIn: 180 },
  { id: '2', name: 'Salt', category: 'Spices & Seasonings', quantity: '1 container' },
  { id: '3', name: 'Black Pepper', category: 'Spices & Seasonings', quantity: '1 jar' },
  { id: '4', name: 'Rice', category: 'Grains', quantity: '2 lbs', expiresIn: 365 },
  { id: '5', name: 'Pasta', category: 'Grains', quantity: '3 boxes', expiresIn: 240 },
  { id: '6', name: 'Canned Tomatoes', category: 'Canned Goods', quantity: '4 cans', expiresIn: 90 },
  { id: '7', name: 'Chicken Broth', category: 'Canned Goods', quantity: '2 cartons', expiresIn: 120 },
  { id: '8', name: 'Honey', category: 'Sweeteners', quantity: '1 jar' },
];

export function PantryManagement({ onBack }: PantryManagementProps) {
  const [items, setItems] = useState(mockPantryItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, PantryItem[]>);

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-10 pt-safe pb-3 px-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-semibold">My Pantry</h1>
              <p className="text-xs text-muted-foreground">{items.length} items</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddDialog(true)}
            className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-90 transition-transform shadow-sm"
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pantry items..."
            className="w-full pl-10 pr-4 py-2.5 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-20">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 mb-4 border border-primary/20">
          <div className="flex items-start gap-3">
            <div className="text-2xl">🏺</div>
            <div>
              <h3 className="font-semibold mb-1">Smart Pantry</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Track what you have at home. AI will use these items when generating meal plans to reduce waste and save money.
              </p>
            </div>
          </div>
        </div>

        {Object.keys(groupedItems).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">🏺</div>
            <h3 className="font-medium mb-1">No pantry items</h3>
            <p className="text-muted-foreground text-sm mb-6">Add items you already have at home</p>
            <button
              onClick={() => setShowAddDialog(true)}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium active:scale-95 transition-transform"
            >
              Add Item
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedItems).map(([category, categoryItems]) => (
              <div key={category}>
                <h2 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                  {category}
                </h2>
                <div className="space-y-2">
                  {categoryItems.map(item => (
                    <div
                      key={item.id}
                      className="bg-card rounded-2xl p-4 border border-border"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium mb-1">{item.name}</h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
                            <span>{item.quantity}</span>
                            {item.expiresIn && (
                              <>
                                <span>•</span>
                                <span className={item.expiresIn < 30 ? 'text-destructive' : ''}>
                                  Expires in {item.expiresIn} days
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => deleteItem(item.id)}
                          className="w-8 h-8 rounded-full bg-destructive/10 text-destructive flex items-center justify-center active:scale-90 transition-transform"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddDialog && (
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end"
          onClick={() => setShowAddDialog(false)}
        >
          <div
            className="bg-card rounded-t-3xl p-6 w-full animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
            <h2 className="text-xl font-semibold mb-4">Add Pantry Item</h2>
            <input
              type="text"
              placeholder="Item name"
              className="w-full px-4 py-3 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20 mb-3"
            />
            <input
              type="text"
              placeholder="Quantity (e.g., 1 bottle)"
              className="w-full px-4 py-3 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20 mb-3"
            />
            <select className="w-full px-4 py-3 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20 mb-4">
              <option>Select category</option>
              <option>Oils & Vinegars</option>
              <option>Spices & Seasonings</option>
              <option>Grains</option>
              <option>Canned Goods</option>
              <option>Sweeteners</option>
            </select>
            <div className="flex gap-3">
              <button
                onClick={() => setShowAddDialog(false)}
                className="flex-1 bg-secondary text-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddDialog(false)}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform"
              >
                Add Item
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
