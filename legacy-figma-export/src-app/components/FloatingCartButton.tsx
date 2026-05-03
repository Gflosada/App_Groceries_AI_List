import { ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface FloatingCartButtonProps {
  itemCount: number;
  total: number;
  onClick: () => void;
}

export function FloatingCartButton({ itemCount, total, onClick }: FloatingCartButtonProps) {
  if (itemCount === 0) return null;

  return (
    <motion.button
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      onClick={onClick}
      className="absolute bottom-20 left-4 right-4 bg-primary text-primary-foreground rounded-2xl px-6 py-4 shadow-2xl active:scale-95 transition-transform z-40 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center">
          <ShoppingBag className="w-5 h-5" />
        </div>
        <div className="text-left">
          <div className="font-semibold">View Cart</div>
          <div className="text-xs opacity-90">{itemCount} {itemCount === 1 ? 'item' : 'items'}</div>
        </div>
      </div>
      <div className="font-semibold text-lg">${total.toFixed(2)}</div>
    </motion.button>
  );
}
