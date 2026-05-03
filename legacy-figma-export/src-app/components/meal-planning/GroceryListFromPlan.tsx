import { ChevronLeft, ShoppingCart, Check, Plus, Minus, Filter, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { SubstitutionSheet } from './SubstitutionSheet';
import { toast } from 'sonner';

interface GroceryItem {
  id: string;
  name: string;
  amount: string;
  category: string;
  price: number;
  checked: boolean;
}

interface GroceryListFromPlanProps {
  onBack: () => void;
  onAddAllToCart: () => void;
}

const mockGroceryList: GroceryItem[] = [
  { id: '1', name: 'Salmon fillet', amount: '3 lbs', category: 'Meat & Seafood', price: 24.99, checked: false },
  { id: '2', name: 'Chicken breast', amount: '2 lbs', category: 'Meat & Seafood', price: 12.99, checked: false },
  { id: '3', name: 'Greek yogurt', amount: '32 oz', category: 'Dairy', price: 5.49, checked: false },
  { id: '4', name: 'Quinoa', amount: '2 cups', category: 'Grains', price: 6.99, checked: false },
  { id: '5', name: 'Avocados', amount: '6', category: 'Produce', price: 7.99, checked: false },
  { id: '6', name: 'Spinach', amount: '10 oz', category: 'Produce', price: 3.99, checked: false },
  { id: '7', name: 'Cherry tomatoes', amount: '3 pints', category: 'Produce', price: 8.97, checked: false },
  { id: '8', name: 'Eggs', amount: '18 count', category: 'Dairy', price: 6.49, checked: false },
  { id: '9', name: 'Whole wheat bread', amount: '1 loaf', category: 'Bakery', price: 4.49, checked: false },
  { id: '10', name: 'Olive oil', amount: '16 oz', category: 'Pantry', price: 9.99, checked: false },
];

export function GroceryListFromPlan({ onBack, onAddAllToCart }: GroceryListFromPlanProps) {
  const [items, setItems] = useState(mockGroceryList);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showSubstitutions, setShowSubstitutions] = useState(false);

  const categories = Array.from(new Set(items.map(item => item.category)));
  const filteredItems = selectedCategory
    ? items.filter(item => item.category === selectedCategory)
    : items;

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, GroceryItem[]>);

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const estimatedTotal = subtotal * 1.08;
  const checkedCount = items.filter(item => item.checked).length;

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-10 pt-safe pb-3 px-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-semibold">Grocery List</h1>
              <p className="text-xs text-muted-foreground">
                {items.length} items • ${estimatedTotal.toFixed(2)}
              </p>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
              selectedCategory === null ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
            }`}
          >
            All ({items.length})
          </button>
          {categories.map(category => {
            const count = items.filter(item => item.category === category).length;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                  selectedCategory === category ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-48">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 mb-4 border border-primary/20">
          <div className="flex items-start gap-3 mb-3">
            <div className="text-2xl">📋</div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Auto-Generated List</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This list includes all ingredients from your 7-day meal plan, with quantities merged and optimized.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowSubstitutions(true)}
            className="w-full bg-background/50 backdrop-blur-sm py-2.5 px-3 rounded-xl flex items-center justify-between active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Smart Substitutions</span>
            </div>
            <span className="text-xs text-primary font-semibold">Save $16.50</span>
          </button>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category}>
              <h2 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                {category}
              </h2>
              <div className="space-y-2">
                {categoryItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className="w-full bg-card rounded-2xl p-4 border border-border active:scale-[0.98] transition-transform"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                          item.checked
                            ? 'bg-primary border-primary'
                            : 'border-muted-foreground/30'
                        }`}
                      >
                        {item.checked && <Check className="w-4 h-4 text-primary-foreground" strokeWidth={3} />}
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className={`font-medium mb-1 ${item.checked ? 'line-through text-muted-foreground' : ''}`}>
                          {item.name}
                        </h3>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{item.amount}</span>
                          <span className="font-semibold text-sm">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border p-4 pb-20 z-40">
        <div>
          <div className="bg-card rounded-2xl p-4 mb-3 border border-border">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-muted-foreground">Est. Tax</span>
              <span className="font-medium">${(estimatedTotal - subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border">
              <span className="font-semibold">Total</span>
              <span className="font-semibold text-lg text-primary">${estimatedTotal.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={onAddAllToCart}
            className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform flex items-center justify-center gap-2 shadow-lg"
          >
            <ShoppingCart className="w-5 h-5" />
            Add All to Cart
          </button>
          {checkedCount > 0 && (
            <p className="text-center text-xs text-muted-foreground mt-2">
              {checkedCount} items checked
            </p>
          )}
        </div>
      </div>

      <SubstitutionSheet
        isOpen={showSubstitutions}
        onClose={() => setShowSubstitutions(false)}
        onApply={() => {
          setShowSubstitutions(false);
          toast.success('Substitutions applied!', {
            description: 'Your grocery list has been updated',
          });
        }}
      />
    </div>
  );
}
