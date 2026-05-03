import { X, Sparkles, ShoppingCart, Calendar, Utensils } from 'lucide-react';

interface FeatureTipProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FeatureTip({ isOpen, onClose }: FeatureTipProps) {
  if (!isOpen) return null;

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Plans',
      description: 'Get personalized meal plans based on your goals and preferences',
      color: '#34C759',
    },
    {
      icon: ShoppingCart,
      title: 'Auto Grocery Lists',
      description: 'Automatically generate shopping lists from your meal plan',
      color: '#007AFF',
    },
    {
      icon: Calendar,
      title: 'Weekly Planning',
      description: 'Plan 1 day to 1 month ahead with customizable schedules',
      color: '#FF9500',
    },
    {
      icon: Utensils,
      title: 'Smart Substitutions',
      description: 'Save money with AI-recommended ingredient swaps',
      color: '#5856D6',
    },
  ];

  return (
    <div
      className="absolute inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-background rounded-3xl w-full overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-4xl mb-3">✨</div>
          <h2 className="text-2xl font-semibold mb-2">AI Meal Planning</h2>
          <p className="text-sm opacity-90">
            Your personal nutrition assistant
          </p>
        </div>

        <div className="p-6 space-y-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="flex gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: feature.color }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-6 pt-0">
          <button
            onClick={onClose}
            className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
