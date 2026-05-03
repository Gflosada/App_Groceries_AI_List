import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
}

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Map<string, number>;
  products: Product[];
  onAddToCart: (productId: string) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
}

export function CartSheet({
  isOpen,
  onClose,
  cart,
  products,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
}: CartSheetProps) {
  if (!isOpen) return null;

  const cartItems = Array.from(cart.entries())
    .map(([productId, quantity]) => {
      const product = products.find(p => p.id === productId);
      return product ? { product, quantity } : null;
    })
    .filter(Boolean) as { product: Product; quantity: number }[];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex flex-col justify-end"
      onClick={onClose}
    >
      <div
        className="bg-background rounded-t-3xl max-h-[85vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 text-primary w-10 h-10 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold">Your Cart</h2>
              <p className="text-xs text-muted-foreground">{cartItems.length} items</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="font-medium mb-1">Your cart is empty</h3>
              <p className="text-muted-foreground text-sm">Add some items to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map(({ product, quantity }) => (
                <div key={product.id} className="bg-card rounded-2xl p-3 flex gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-xl object-cover bg-secondary"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm mb-1 truncate">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{product.unit}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">${product.price.toFixed(2)}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onRemoveFromCart(product.id)}
                          className="bg-secondary w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-transform"
                        >
                          {quantity === 1 ? (
                            <Trash2 className="w-3.5 h-3.5" />
                          ) : (
                            <Minus className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <span className="font-semibold min-w-[20px] text-center text-sm">
                          {quantity}
                        </span>
                        <button
                          onClick={() => onAddToCart(product.id)}
                          className="bg-primary text-primary-foreground w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-transform"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-border p-4 bg-background">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border">
                <span className="font-semibold">Total</span>
                <span className="font-semibold text-lg">${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform mb-2">
              Checkout
            </button>
            <button
              onClick={onClearCart}
              className="w-full bg-secondary text-foreground py-3 rounded-2xl font-medium text-sm active:scale-95 transition-transform"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
