import { useState } from 'react';
import { Plus, ShoppingCart, Calendar, Trash2, ChevronRight } from 'lucide-react';

interface GroceryList {
  id: string;
  name: string;
  items: number;
  createdAt: Date;
  color: string;
}

export function ListsTab() {
  const [lists, setLists] = useState<GroceryList[]>([
    { id: '1', name: 'Weekly Groceries', items: 12, createdAt: new Date('2026-04-18'), color: '#34C759' },
    { id: '2', name: 'Party Supplies', items: 8, createdAt: new Date('2026-04-15'), color: '#FF9500' },
    { id: '3', name: 'Healthy Meal Prep', items: 15, createdAt: new Date('2026-04-14'), color: '#007AFF' },
  ]);

  const [showNewListDialog, setShowNewListDialog] = useState(false);

  const handleDeleteList = (id: string) => {
    setLists(lists.filter(list => list.id !== id));
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background z-10 pt-safe pb-4 px-4">
        <div className="flex items-center justify-between mb-1 mt-2">
          <h1 className="text-2xl font-semibold">My Lists</h1>
          <button
            onClick={() => setShowNewListDialog(true)}
            className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center active:scale-90 transition-transform shadow-sm"
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
        <p className="text-muted-foreground text-sm">Organize your shopping</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24">
        {lists.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="font-medium mb-1">No lists yet</h3>
            <p className="text-muted-foreground text-sm mb-6">Create your first grocery list to get started</p>
            <button
              onClick={() => setShowNewListDialog(true)}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium active:scale-95 transition-transform"
            >
              Create List
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {lists.map((list) => (
              <div
                key={list.id}
                className="bg-card rounded-2xl p-4 shadow-sm active:scale-[0.98] transition-transform"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${list.color}20` }}
                    >
                      <ShoppingCart className="w-6 h-6" style={{ color: list.color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{list.name}</h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{list.items} items</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {list.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-secondary text-foreground py-2.5 rounded-xl font-medium text-sm active:scale-95 transition-transform">
                    Open List
                  </button>
                  <button
                    onClick={() => handleDeleteList(list.id)}
                    className="bg-destructive/10 text-destructive px-4 py-2.5 rounded-xl active:scale-95 transition-transform"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showNewListDialog && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end" onClick={() => setShowNewListDialog(false)}>
          <div
            className="bg-card rounded-t-3xl p-6 w-full animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
            <h2 className="text-xl font-semibold mb-4">New List</h2>
            <input
              type="text"
              placeholder="List name"
              className="w-full px-4 py-3 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20 mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowNewListDialog(false)}
                className="flex-1 bg-secondary text-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowNewListDialog(false)}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
