import { X, Check } from 'lucide-react';
import { useState } from 'react';

interface SavePlanSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
}

export function SavePlanSheet({ isOpen, onClose, onSave }: SavePlanSheetProps) {
  const [planName, setPlanName] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (planName.trim()) {
      onSave(planName);
      setPlanName('');
    }
  };

  return (
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-t-3xl p-6 w-full animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Check className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Save Meal Plan</h2>
            <p className="text-sm text-muted-foreground">Quick access for next time</p>
          </div>
        </div>
        <input
          type="text"
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          placeholder="Plan name (e.g., Week 1)"
          className="w-full px-4 py-3 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20 mb-4"
        />
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-secondary text-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!planName.trim()}
            className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-medium active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100"
          >
            Save Plan
          </button>
        </div>
      </div>
    </div>
  );
}
