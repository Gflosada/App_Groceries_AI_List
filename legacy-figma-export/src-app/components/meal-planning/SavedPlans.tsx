import { ChevronRight, Calendar, ShoppingCart, Trash2 } from 'lucide-react';

interface SavedPlan {
  id: string;
  name: string;
  goal: string;
  days: number;
  createdAt: Date;
  estimatedCost: number;
}

interface SavedPlansProps {
  onSelectPlan: (planId: string) => void;
}

const mockSavedPlans: SavedPlan[] = [
  {
    id: '1',
    name: 'Weight Loss Week 1',
    goal: 'Lose Weight',
    days: 7,
    createdAt: new Date('2026-04-15'),
    estimatedCost: 142.50,
  },
  {
    id: '2',
    name: 'Muscle Building Plan',
    goal: 'Build Muscle',
    days: 7,
    createdAt: new Date('2026-04-10'),
    estimatedCost: 185.00,
  },
];

export function SavedPlans({ onSelectPlan }: SavedPlansProps) {
  return (
    <div className="px-4 py-4">
      <h2 className="font-semibold mb-3">Saved Plans</h2>
      {mockSavedPlans.length === 0 ? (
        <div className="bg-card rounded-2xl p-6 text-center border border-border">
          <div className="text-4xl mb-3">📋</div>
          <h3 className="font-medium mb-1">No saved plans</h3>
          <p className="text-sm text-muted-foreground">
            Save meal plans to quickly reuse them
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockSavedPlans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => onSelectPlan(plan.id)}
              className="w-full bg-card rounded-2xl p-4 border border-border active:scale-[0.98] transition-transform"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 text-left">
                  <h3 className="font-semibold mb-1">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.goal}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {plan.days} days
                </span>
                <span className="flex items-center gap-1">
                  <ShoppingCart className="w-3 h-3" />
                  ${plan.estimatedCost}
                </span>
                <span>
                  {plan.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
