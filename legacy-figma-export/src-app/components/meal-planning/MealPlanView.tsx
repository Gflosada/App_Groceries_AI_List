import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Calendar as CalendarIcon, List, ShoppingCart, Bookmark, MoreVertical, ChevronRight } from 'lucide-react';
import type { MealPreferences } from './PreferencesSetup';
import { SavePlanSheet } from './SavePlanSheet';
import { NutritionSummary } from './NutritionSummary';
import { toast } from 'sonner';

interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  image: string;
  calories: number;
  protein: number;
  cookTime: number;
  difficulty: string;
}

interface DayPlan {
  date: string;
  meals: Meal[];
}

interface MealPlanViewProps {
  preferences: MealPreferences;
  goalId: string;
  onBack: () => void;
  onMealClick: (meal: Meal) => void;
  onViewGroceryList: () => void;
}

const mockMealPlan: DayPlan[] = [
  {
    date: '2026-04-20',
    meals: [
      {
        id: '1',
        name: 'Greek Yogurt Parfait',
        type: 'breakfast',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
        calories: 320,
        protein: 18,
        cookTime: 5,
        difficulty: 'easy',
      },
      {
        id: '2',
        name: 'Grilled Chicken Salad',
        type: 'lunch',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
        calories: 420,
        protein: 35,
        cookTime: 20,
        difficulty: 'easy',
      },
      {
        id: '3',
        name: 'Salmon with Quinoa',
        type: 'dinner',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
        calories: 520,
        protein: 42,
        cookTime: 30,
        difficulty: 'medium',
      },
    ],
  },
  {
    date: '2026-04-21',
    meals: [
      {
        id: '4',
        name: 'Avocado Toast',
        type: 'breakfast',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80',
        calories: 340,
        protein: 12,
        cookTime: 10,
        difficulty: 'easy',
      },
      {
        id: '5',
        name: 'Turkey Wrap',
        type: 'lunch',
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80',
        calories: 380,
        protein: 28,
        cookTime: 15,
        difficulty: 'easy',
      },
      {
        id: '6',
        name: 'Beef Stir Fry',
        type: 'dinner',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
        calories: 480,
        protein: 38,
        cookTime: 25,
        difficulty: 'medium',
      },
    ],
  },
];

export function MealPlanView({ preferences, goalId, onBack, onMealClick, onViewGroceryList }: MealPlanViewProps) {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedDay, setSelectedDay] = useState(0);
  const [showSavePlan, setShowSavePlan] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const totalCalories = mockMealPlan[selectedDay]?.meals.reduce((sum, meal) => sum + meal.calories, 0) || 0;
  const totalProtein = mockMealPlan[selectedDay]?.meals.reduce((sum, meal) => sum + meal.protein, 0) || 0;

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        setScrollY(scrollContainerRef.current.scrollTop);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const headerOpacity = Math.max(0, 1 - scrollY / 150);
  const headerScale = Math.max(0.3, 1 - scrollY / 300);
  const dateScale = Math.min(1.15, 1 + scrollY / 400);
  const dateSpacing = Math.min(8, scrollY / 50);

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-10 pt-safe pb-3 px-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-semibold">Your Meal Plan</h1>
              <p className="text-xs text-muted-foreground">7-day personalized plan</p>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('list')}
            className={`flex-1 py-2 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all ${
              viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
            }`}
          >
            <List className="w-4 h-4" />
            List
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`flex-1 py-2 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all ${
              viewMode === 'calendar' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            Calendar
          </button>
        </div>
      </div>

      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto pb-40">
        <div className="px-4 py-4">
          <div
            className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 mb-4 border border-primary/20 transition-all duration-300"
            style={{
              opacity: headerOpacity,
              transform: `scale(${headerScale})`,
              transformOrigin: 'top center',
              marginBottom: scrollY > 100 ? '0px' : '16px',
            }}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="text-2xl">🎯</div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Why This Plan Works</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  High-protein meals keep you full while supporting muscle maintenance. Each day is ~1,600 calories to create a healthy deficit for weight loss.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-primary/10">
              <div className="text-center">
                <div className="font-semibold text-lg text-primary">{totalCalories}</div>
                <div className="text-xs text-muted-foreground">Calories/day</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-lg text-primary">{totalProtein}g</div>
                <div className="text-xs text-muted-foreground">Protein/day</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-lg text-primary">${preferences.budget}</div>
                <div className="text-xs text-muted-foreground">Budget</div>
              </div>
            </div>
          </div>

          <div
            className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide sticky top-0 bg-background z-20 py-2 -mx-4 px-4 transition-all duration-300"
            style={{
              transform: `scale(${dateScale})`,
              gap: `${dateSpacing}px`,
            }}
          >
            {mockMealPlan.map((day, idx) => {
              const date = new Date(day.date);
              const dayScale = selectedDay === idx ? 1.05 : 1;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedDay(idx)}
                  className={`flex flex-col items-center justify-center min-w-[60px] h-[70px] rounded-xl transition-all flex-shrink-0 ${
                    selectedDay === idx
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'bg-secondary text-foreground'
                  }`}
                  style={{
                    transform: `scale(${dayScale})`,
                  }}
                >
                  <span className={`text-xs opacity-75 mb-1 transition-all ${scrollY > 50 ? 'text-[10px]' : ''}`}>
                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className={`font-semibold transition-all ${scrollY > 50 ? 'text-2xl' : 'text-lg'}`}>
                    {date.getDate()}
                  </span>
                </button>
              );
            })}
          </div>

          <NutritionSummary
            calories={totalCalories}
            protein={totalProtein}
            carbs={120}
            fat={48}
            target={{ calories: 1600, protein: 100 }}
          />

          <div className="space-y-3 mt-4">
            {mockMealPlan[selectedDay]?.meals.map((meal) => (
              <button
                key={meal.id}
                onClick={() => onMealClick(meal)}
                className="w-full bg-card rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform"
              >
                <div className="flex gap-3 p-3">
                  <img
                    src={meal.image}
                    alt={meal.name}
                    className="w-24 h-24 rounded-xl object-cover bg-secondary"
                  />
                  <div className="flex-1 text-left">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <span className="text-xs font-medium text-primary uppercase tracking-wide">
                          {meal.type}
                        </span>
                        <h3 className="font-semibold">{meal.name}</h3>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                      <span>{meal.calories} cal</span>
                      <span>•</span>
                      <span>{meal.protein}g protein</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-secondary px-2 py-1 rounded-md">
                        {meal.cookTime} min
                      </span>
                      <span className="text-xs bg-secondary px-2 py-1 rounded-md capitalize">
                        {meal.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border p-4 pb-20 z-40">
        <div className="space-y-2">
          <button
            onClick={onViewGroceryList}
            className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform flex items-center justify-center gap-2 shadow-lg"
          >
            <ShoppingCart className="w-5 h-5" />
            View Grocery List
          </button>
          <button
            onClick={() => setShowSavePlan(true)}
            className="w-full bg-secondary text-foreground py-3 rounded-2xl font-medium text-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <Bookmark className="w-4 h-4" />
            Save Plan
          </button>
        </div>
      </div>

      <SavePlanSheet
        isOpen={showSavePlan}
        onClose={() => setShowSavePlan(false)}
        onSave={(name) => {
          setShowSavePlan(false);
          toast.success('Plan saved!', {
            description: `"${name}" is now in your saved plans`,
          });
        }}
      />
    </div>
  );
}
