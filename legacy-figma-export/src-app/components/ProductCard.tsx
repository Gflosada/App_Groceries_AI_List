import { Plus, Minus, Check } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { SaveToFavoritesButton } from './SaveToFavoritesButton';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  inCart?: boolean;
  quantity?: number;
  isFavorite?: boolean;
  onAdd?: () => void;
  onRemove?: () => void;
  onToggleFavorite?: () => void;
}

export function ProductCard({
  name,
  price,
  unit,
  image,
  inCart = false,
  quantity = 0,
  isFavorite = false,
  onAdd,
  onRemove,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform">
      <div className="aspect-square bg-secondary relative overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        {inCart && quantity > 0 && (
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center">
            <Check className="w-4 h-4" strokeWidth={3} />
          </div>
        )}
        {onToggleFavorite && (
          <div className="absolute top-2 left-2">
            <SaveToFavoritesButton
              isFavorite={isFavorite}
              onToggle={onToggleFavorite}
            />
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm mb-1 line-clamp-2">{name}</h3>
        <p className="text-muted-foreground text-xs mb-3">{unit}</p>
        <div className="flex items-center justify-between">
          <span className="font-semibold">${price.toFixed(2)}</span>
          {!inCart || quantity === 0 ? (
            <button
              onClick={onAdd}
              className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-transform"
            >
              <Plus className="w-5 h-5" strokeWidth={2.5} />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onRemove}
                className="bg-secondary text-foreground w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-transform"
              >
                <Minus className="w-4 h-4" strokeWidth={2.5} />
              </button>
              <span className="font-semibold min-w-[20px] text-center">{quantity}</span>
              <button
                onClick={onAdd}
                className="bg-primary text-primary-foreground w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-transform"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
