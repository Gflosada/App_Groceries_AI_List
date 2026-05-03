import { X, ArrowRight, Check } from 'lucide-react';

interface Substitution {
  original: string;
  replacement: string;
  reason: string;
  priceDiff: number;
}

interface SubstitutionSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: () => void;
}

const mockSubstitutions: Substitution[] = [
  {
    original: 'Salmon fillet',
    replacement: 'Cod fillet',
    reason: 'Similar protein, lower cost',
    priceDiff: -8.00,
  },
  {
    original: 'Organic blueberries',
    replacement: 'Regular blueberries',
    reason: 'Same nutrition value',
    priceDiff: -2.50,
  },
  {
    original: 'Grass-fed beef',
    replacement: 'Regular ground beef',
    reason: 'Budget-friendly option',
    priceDiff: -6.00,
  },
];

export function SubstitutionSheet({ isOpen, onClose, onApply }: SubstitutionSheetProps) {
  if (!isOpen) return null;

  const totalSavings = mockSubstitutions.reduce((sum, sub) => sum + Math.abs(sub.priceDiff), 0);

  return (
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end"
      onClick={onClose}
    >
      <div
        className="bg-background rounded-t-3xl max-h-[80vh] flex flex-col animate-slide-up w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="font-semibold">Smart Substitutions</h2>
            <p className="text-xs text-muted-foreground">Save ${totalSavings.toFixed(2)} with these swaps</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 mb-4 border border-primary/20">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h3 className="font-semibold mb-1">AI Recommendations</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Based on your budget and preferences, we suggest these ingredient swaps to save money while maintaining nutrition.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {mockSubstitutions.map((sub, idx) => (
              <div key={idx} className="bg-card rounded-2xl p-4 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm text-muted-foreground line-through">{sub.original}</span>
                  <ArrowRight className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{sub.replacement}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{sub.reason}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">
                    Save ${Math.abs(sub.priceDiff).toFixed(2)}
                  </span>
                  <Check className="w-5 h-5 text-primary" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border p-4 bg-background">
          <button
            onClick={onApply}
            className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform"
          >
            Apply All Substitutions
          </button>
        </div>
      </div>
    </div>
  );
}
