import { useState } from 'react';
import { ChevronLeft, ChevronDown, Plus, X } from 'lucide-react';

interface PreferencesSetupProps {
  goalId: string;
  onBack: () => void;
  onGenerate: (preferences: MealPreferences) => void;
}

export interface MealPreferences {
  timeframe: '1-day' | '1-week' | '1-month';
  people: number;
  mealsPerDay: number;
  budget: number;
  dietaryRestrictions: string[];
  dislikedIngredients: string[];
  preferredCuisines: string[];
  cookingDifficulty: 'easy' | 'medium' | 'advanced';
  usePantryItems: boolean;
}

const dietaryOptions = ['Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Low-Carb', 'Keto', 'Paleo'];
const cuisineOptions = ['Italian', 'Mexican', 'Asian', 'Mediterranean', 'American', 'Indian'];

export function PreferencesSetup({ goalId, onBack, onGenerate }: PreferencesSetupProps) {
  const [timeframe, setTimeframe] = useState<'1-day' | '1-week' | '1-month'>('1-week');
  const [people, setPeople] = useState(2);
  const [mealsPerDay, setMealsPerDay] = useState(3);
  const [budget, setBudget] = useState(150);
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
  const [dislikedIngredients, setDislikedIngredients] = useState<string[]>([]);
  const [preferredCuisines, setPreferredCuisines] = useState<string[]>([]);
  const [cookingDifficulty, setCookingDifficulty] = useState<'easy' | 'medium' | 'advanced'>('medium');
  const [usePantryItems, setUsePantryItems] = useState(true);
  const [newIngredient, setNewIngredient] = useState('');

  const handleGenerate = () => {
    onGenerate({
      timeframe,
      people,
      mealsPerDay,
      budget,
      dietaryRestrictions,
      dislikedIngredients,
      preferredCuisines,
      cookingDifficulty,
      usePantryItems,
    });
  };

  const toggleDietary = (option: string) => {
    setDietaryRestrictions(prev =>
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  };

  const toggleCuisine = (option: string) => {
    setPreferredCuisines(prev =>
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  };

  const addDislikedIngredient = () => {
    if (newIngredient.trim()) {
      setDislikedIngredients(prev => [...prev, newIngredient.trim()]);
      setNewIngredient('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-10 pt-safe pb-3 px-4 border-b border-border">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">Customize Your Plan</h1>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-28">
        <div className="space-y-6">
          <div>
            <label className="block mb-3 font-semibold">Timeframe</label>
            <div className="grid grid-cols-3 gap-2">
              {(['1-day', '1-week', '1-month'] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setTimeframe(option)}
                  className={`py-3 rounded-xl font-medium transition-all ${
                    timeframe === option
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-secondary text-foreground'
                  }`}
                >
                  {option === '1-day' ? '1 Day' : option === '1-week' ? '1 Week' : '1 Month'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 font-semibold text-sm">People</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPeople(Math.max(1, people - 1))}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform"
                >
                  -
                </button>
                <span className="flex-1 text-center font-semibold">{people}</span>
                <button
                  onClick={() => setPeople(people + 1)}
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-90 transition-transform"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-sm">Meals/Day</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMealsPerDay(Math.max(1, mealsPerDay - 1))}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform"
                >
                  -
                </button>
                <span className="flex-1 text-center font-semibold">{mealsPerDay}</span>
                <button
                  onClick={() => setMealsPerDay(Math.min(5, mealsPerDay + 1))}
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-90 transition-transform"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="font-semibold text-sm">Budget</label>
              <span className="font-semibold text-primary">${budget}</span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full h-2 bg-secondary rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
            />
          </div>

          <div>
            <label className="block mb-3 font-semibold">Dietary Restrictions</label>
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => toggleDietary(option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    dietaryRestrictions.includes(option)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-foreground'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-3 font-semibold">Preferred Cuisines</label>
            <div className="flex flex-wrap gap-2">
              {cuisineOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => toggleCuisine(option)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    preferredCuisines.includes(option)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-foreground'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Disliked Ingredients</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addDislikedIngredient()}
                placeholder="e.g., cilantro, mushrooms"
                className="flex-1 px-4 py-2.5 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                onClick={addDislikedIngredient}
                className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center active:scale-90 transition-transform"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            {dislikedIngredients.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {dislikedIngredients.map((ingredient, idx) => (
                  <div key={idx} className="flex items-center gap-1 bg-secondary px-3 py-1.5 rounded-full">
                    <span className="text-sm">{ingredient}</span>
                    <button
                      onClick={() => setDislikedIngredients(prev => prev.filter((_, i) => i !== idx))}
                      className="w-4 h-4 rounded-full bg-muted flex items-center justify-center active:scale-90 transition-transform"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block mb-3 font-semibold">Cooking Difficulty</label>
            <div className="grid grid-cols-3 gap-2">
              {(['easy', 'medium', 'advanced'] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setCookingDifficulty(option)}
                  className={`py-3 rounded-xl font-medium capitalize transition-all ${
                    cookingDifficulty === option
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-secondary text-foreground'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-2xl p-4 border border-border">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Use Pantry Items</h3>
                <p className="text-sm text-muted-foreground">Include ingredients you already have</p>
              </div>
              <button
                onClick={() => setUsePantryItems(!usePantryItems)}
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  usePantryItems ? 'bg-primary' : 'bg-switch-background'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-6 h-6 bg-white rounded-full transition-transform ${
                    usePantryItems ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 bg-background/95 backdrop-blur-xl border-t border-border p-4 pb-20">
        <button
          onClick={handleGenerate}
          className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform shadow-lg"
        >
          Generate Meal Plan
        </button>
      </div>
    </div>
  );
}
