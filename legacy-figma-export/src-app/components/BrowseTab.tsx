import { useState, useRef, useEffect } from 'react';
import { SearchBar } from './SearchBar';
import { CategoryPill } from './CategoryPill';
import { ProductCard } from './ProductCard';
import { ShoppingBag } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
}

interface BrowseTabProps {
  products: Product[];
  cart: Map<string, number>;
  favoriteIds: string[];
  onAddToCart: (productId: string) => void;
  onRemoveFromCart: (productId: string) => void;
  onOpenCart: () => void;
  onOpenMealPlanning: () => void;
  onToggleFavorite: (productId: string) => void;
}

const categories = [
  { id: 'all', label: 'All', icon: '🛒' },
  { id: 'fruits', label: 'Fruits', icon: '🍎' },
  { id: 'vegetables', label: 'Vegetables', icon: '🥬' },
  { id: 'dairy', label: 'Dairy', icon: '🥛' },
  { id: 'meat', label: 'Meat', icon: '🥩' },
  { id: 'bakery', label: 'Bakery', icon: '🍞' },
  { id: 'snacks', label: 'Snacks', icon: '🍿' },
];

export function BrowseTab({ products, cart, favoriteIds, onAddToCart, onRemoveFromCart, onOpenCart, onOpenMealPlanning, onToggleFavorite }: BrowseTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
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

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    // Keep filtered results anchored at the top so the browse layout does not
    // look empty or clipped after switching categories or search text.
    scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    setScrollY(0);
  }, [searchQuery, selectedCategory]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartCount = Array.from(cart.values()).reduce((sum, qty) => sum + qty, 0);

  const headerScale = Math.max(0.85, 1 - scrollY / 400);
  const subtitleOpacity = Math.max(0, 1 - scrollY / 100);

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-10 pt-safe pb-4 px-4 transition-all duration-300">
        <div className="flex items-center justify-between mb-4 mt-2">
          <div
            className="transition-all duration-300"
            style={{ transform: `scale(${headerScale})`, transformOrigin: 'left center' }}
          >
            <h1 className="text-2xl font-semibold">Browse</h1>
            <p
              className="text-muted-foreground text-sm transition-opacity duration-300"
              style={{ opacity: subtitleOpacity }}
            >
              Fresh groceries delivered
            </p>
          </div>
          {cartCount > 0 && (
            <button
              onClick={onOpenCart}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-full flex items-center gap-2 active:scale-95 transition-transform shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="font-semibold">{cartCount}</span>
            </button>
          )}
        </div>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <div className="px-4 mb-4">
        <button
          onClick={onOpenMealPlanning}
          className="w-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl p-4 mb-4 active:scale-[0.98] transition-transform shadow-lg relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IndoaXRlIiBmaWxsLW9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==')] opacity-50" />
          <div className="relative flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">✨</span>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold mb-0.5">AI Meal Planning</h3>
              <p className="text-sm opacity-90">Get personalized plans + auto grocery lists</p>
            </div>
            <ShoppingBag className="w-5 h-5 opacity-75" />
          </div>
        </button>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <CategoryPill
              key={category.id}
              label={category.label}
              icon={category.icon}
              isActive={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            />
          ))}
        </div>
      </div>

      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 pb-24">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-medium mb-1">No products found</h3>
            <p className="text-muted-foreground text-sm">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                inCart={cart.has(product.id)}
                quantity={cart.get(product.id) || 0}
                isFavorite={favoriteIds.includes(product.id)}
                onAdd={() => onAddToCart(product.id)}
                onRemove={() => onRemoveFromCart(product.id)}
                onToggleFavorite={() => onToggleFavorite(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
