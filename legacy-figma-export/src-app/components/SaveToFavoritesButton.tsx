import { Heart } from 'lucide-react';

interface SaveToFavoritesButtonProps {
  isFavorite?: boolean;
  onToggle: () => void;
  className?: string;
}

export function SaveToFavoritesButton({ isFavorite = false, onToggle, className = '' }: SaveToFavoritesButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-all shadow-sm ${className}`}
    >
      <Heart
        className={`w-4 h-4 transition-all ${
          isFavorite ? 'text-destructive fill-destructive' : 'text-foreground'
        }`}
      />
    </button>
  );
}
