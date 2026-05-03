import { Target, Dumbbell, Heart, DollarSign, Leaf, Zap, Users, ChevronRight } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  color: string;
  gradient: string;
}

interface GoalSelectionProps {
  onSelectGoal: (goalId: string) => void;
}

const goals: Goal[] = [
  {
    id: 'lose-weight',
    title: 'Lose Weight',
    subtitle: 'Low-calorie, high-protein meals',
    icon: Target,
    color: '#FF2D55',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 'build-muscle',
    title: 'Build Muscle',
    subtitle: 'High-protein, balanced nutrition',
    icon: Dumbbell,
    color: '#5856D6',
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'eat-healthy',
    title: 'Eat Healthy',
    subtitle: 'Balanced, nutritious meals',
    icon: Heart,
    color: '#FF3B30',
    gradient: 'from-red-500 to-pink-500',
  },
  {
    id: 'budget-meals',
    title: 'Budget Meals',
    subtitle: 'Affordable, delicious options',
    icon: DollarSign,
    color: '#34C759',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    id: 'vegetarian',
    title: 'Vegetarian',
    subtitle: 'Plant-based with dairy & eggs',
    icon: Leaf,
    color: '#30D158',
    gradient: 'from-green-400 to-emerald-400',
  },
  {
    id: 'vegan',
    title: 'Vegan',
    subtitle: 'Fully plant-based meals',
    icon: Leaf,
    color: '#32ADE6',
    gradient: 'from-cyan-400 to-blue-400',
  },
  {
    id: 'quick-meals',
    title: 'Quick Meals',
    subtitle: 'Under 30 minutes to prepare',
    icon: Zap,
    color: '#FF9500',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    id: 'family-meals',
    title: 'Family Meals',
    subtitle: 'Kid-friendly, crowd-pleasing',
    icon: Users,
    color: '#007AFF',
    gradient: 'from-blue-500 to-cyan-500',
  },
];

export function GoalSelection({ onSelectGoal }: GoalSelectionProps) {
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background z-10 pt-safe pb-4 px-4 border-b border-border">
        <h1 className="text-2xl font-semibold mt-2 mb-1">AI Meal Planning</h1>
        <p className="text-muted-foreground text-sm">What's your goal?</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-20">
        <div className="grid grid-cols-2 gap-3">
          {goals.map((goal) => {
            const Icon = goal.icon;
            return (
              <button
                key={goal.id}
                onClick={() => onSelectGoal(goal.id)}
                className="bg-card rounded-2xl p-4 shadow-sm active:scale-[0.98] transition-transform text-left relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    background: `linear-gradient(135deg, ${goal.color}, transparent)`,
                  }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${goal.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: goal.color }} />
                </div>
                <h3 className="font-semibold mb-1">{goal.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{goal.subtitle}</p>
                <ChevronRight className="w-5 h-5 text-muted-foreground absolute top-4 right-4" />
              </button>
            );
          })}
        </div>

        <div className="mt-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 border border-primary/20">
          <div className="flex items-start gap-3">
            <div className="text-2xl">✨</div>
            <div>
              <h3 className="font-semibold mb-1">AI-Powered Planning</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Get personalized meal plans tailored to your goals, preferences, and budget. Your grocery list is automatically generated.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
