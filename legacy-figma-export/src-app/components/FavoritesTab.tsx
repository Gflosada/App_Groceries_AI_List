import { FavoritesFlow } from './favorites/FavoritesFlow';

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
}

interface FavoritesTabProps {
  products: Product[];
  favoriteIds: string[];
  cart: Map<string, number>;
  onAddToCart: (productId: string) => void;
  onRemoveFromCart: (productId: string) => void;
}

export function FavoritesTab({ products, favoriteIds, cart, onAddToCart, onRemoveFromCart }: FavoritesTabProps) {
  return <FavoritesFlow />;
}
