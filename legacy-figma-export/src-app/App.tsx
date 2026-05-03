import { useState, useMemo } from 'react';
import { Toaster } from 'sonner';
import { TabBar } from './components/TabBar';
import { BrowseTab } from './components/BrowseTab';
import { ListsTab } from './components/ListsTab';
import { FavoritesTab } from './components/FavoritesTab';
import { ProfileTab } from './components/ProfileTab';
import { CartSheet } from './components/CartSheet';
import { FloatingCartButton } from './components/FloatingCartButton';
import { MealPlanningFlow } from './components/meal-planning/MealPlanningFlow';

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Organic Strawberries',
    price: 4.99,
    unit: '1 lb package',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80',
    category: 'fruits',
  },
  {
    id: '2',
    name: 'Fresh Avocados',
    price: 5.99,
    unit: '4 pack',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&q=80',
    category: 'fruits',
  },
  {
    id: '3',
    name: 'Organic Broccoli',
    price: 2.99,
    unit: '1 head',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80',
    category: 'vegetables',
  },
  {
    id: '4',
    name: 'Roma Tomatoes',
    price: 3.49,
    unit: '1 lb',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80',
    category: 'vegetables',
  },
  {
    id: '5',
    name: 'Whole Milk',
    price: 3.99,
    unit: '1 gallon',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80',
    category: 'dairy',
  },
  {
    id: '6',
    name: 'Greek Yogurt',
    price: 5.49,
    unit: '32 oz',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
    category: 'dairy',
  },
  {
    id: '7',
    name: 'Artisan Bread',
    price: 4.49,
    unit: '1 loaf',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
    category: 'bakery',
  },
  {
    id: '8',
    name: 'Croissants',
    price: 6.99,
    unit: '6 pack',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
    category: 'bakery',
  },
  {
    id: '9',
    name: 'Fresh Salmon Fillet',
    price: 12.99,
    unit: '1 lb',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
    category: 'meat',
  },
  {
    id: '10',
    name: 'Chicken Breast',
    price: 8.99,
    unit: '1 lb',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80',
    category: 'meat',
  },
  {
    id: '11',
    name: 'Organic Bananas',
    price: 2.99,
    unit: '1 bunch',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80',
    category: 'fruits',
  },
  {
    id: '12',
    name: 'Honeycrisp Apples',
    price: 4.99,
    unit: '3 lb bag',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80',
    category: 'fruits',
  },
  {
    id: '13',
    name: 'Baby Carrots',
    price: 2.49,
    unit: '1 lb bag',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80',
    category: 'vegetables',
  },
  {
    id: '14',
    name: 'Fresh Spinach',
    price: 3.99,
    unit: '10 oz',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80',
    category: 'vegetables',
  },
  {
    id: '15',
    name: 'Cheddar Cheese',
    price: 5.99,
    unit: '8 oz block',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80',
    category: 'dairy',
  },
  {
    id: '16',
    name: 'Organic Eggs',
    price: 6.49,
    unit: '12 count',
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&q=80',
    category: 'dairy',
  },
  {
    id: '17',
    name: 'Sourdough Bread',
    price: 5.99,
    unit: '1 loaf',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc4c?w=400&q=80',
    category: 'bakery',
  },
  {
    id: '18',
    name: 'Blueberry Muffins',
    price: 7.99,
    unit: '6 pack',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80',
    category: 'bakery',
  },
  {
    id: '19',
    name: 'Ground Beef',
    price: 9.99,
    unit: '1 lb',
    image: 'https://images.unsplash.com/photo-1588347818036-c6299ed34400?w=400&q=80',
    category: 'meat',
  },
  {
    id: '20',
    name: 'Turkey Breast',
    price: 10.99,
    unit: '1 lb',
    image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&q=80',
    category: 'meat',
  },
  {
    id: '21',
    name: 'Organic Blueberries',
    price: 5.99,
    unit: '6 oz container',
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&q=80',
    category: 'fruits',
  },
  {
    id: '22',
    name: 'Fresh Oranges',
    price: 4.49,
    unit: '4 lb bag',
    image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400&q=80',
    category: 'fruits',
  },
  {
    id: '23',
    name: 'Mixed Nuts',
    price: 8.99,
    unit: '12 oz',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=80',
    category: 'snacks',
  },
  {
    id: '24',
    name: 'Potato Chips',
    price: 3.99,
    unit: '8 oz bag',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80',
    category: 'snacks',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('browse');
  const [cart, setCart] = useState<Map<string, number>>(new Map());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['1', '2', '5', '11', '12', '21']);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMealPlanningOpen, setIsMealPlanningOpen] = useState(false);

  const handleAddToCart = (productId: string) => {
    setCart(prev => {
      const newCart = new Map(prev);
      const currentQty = newCart.get(productId) || 0;
      newCart.set(productId, currentQty + 1);
      return newCart;
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => {
      const newCart = new Map(prev);
      const currentQty = newCart.get(productId) || 0;
      if (currentQty <= 1) {
        newCart.delete(productId);
      } else {
        newCart.set(productId, currentQty - 1);
      }
      return newCart;
    });
  };

  const handleClearCart = () => {
    setCart(new Map());
    setIsCartOpen(false);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavoriteIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const cartSummary = useMemo(() => {
    const items = Array.from(cart.entries());
    const itemCount = items.reduce((sum, [, qty]) => sum + qty, 0);
    const total = items.reduce((sum, [productId, qty]) => {
      const product = PRODUCTS.find(p => p.id === productId);
      return sum + (product?.price || 0) * qty;
    }, 0);
    return { itemCount, total };
  }, [cart]);

  return (
    <>
      <Toaster position="top-center" />
      <div className="w-[402px] h-[874px] bg-background mx-auto relative overflow-hidden">
        {activeTab === 'browse' && (
          <BrowseTab
            products={PRODUCTS}
            cart={cart}
            favoriteIds={favoriteIds}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenMealPlanning={() => setIsMealPlanningOpen(true)}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
      {activeTab === 'lists' && <ListsTab />}
      {activeTab === 'favorites' && (
        <FavoritesTab
          products={PRODUCTS}
          favoriteIds={favoriteIds}
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
        />
      )}
      {activeTab === 'profile' && <ProfileTab />}

      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <FloatingCartButton
        itemCount={cartSummary.itemCount}
        total={cartSummary.total}
        onClick={() => setIsCartOpen(true)}
      />

      <CartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={PRODUCTS}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {isMealPlanningOpen && (
        <MealPlanningFlow
          onClose={() => setIsMealPlanningOpen(false)}
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setIsMealPlanningOpen(false);
          }}
        />
      )}
    </div>
    </>
  );
}
