import { useState, useEffect } from 'react';
import { GoalSelection } from './GoalSelection';
import { PreferencesSetup, type MealPreferences } from './PreferencesSetup';
import { AIGenerating } from './AIGenerating';
import { MealPlanView } from './MealPlanView';
import { MealDetail } from './MealDetail';
import { GroceryListFromPlan } from './GroceryListFromPlan';
import { PantryManagement } from './PantryManagement';
import { TabBar } from '../TabBar';
import { toast } from 'sonner';

type Screen =
  | 'goal-selection'
  | 'preferences'
  | 'generating'
  | 'meal-plan'
  | 'meal-detail'
  | 'grocery-list'
  | 'pantry';

interface MealPlanningFlowProps {
  onClose: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface Meal {
  id: string;
  name: string;
  type: string;
  image: string;
  calories: number;
  protein: number;
  cookTime: number;
  difficulty: string;
}

export function MealPlanningFlow({ onClose, activeTab, onTabChange }: MealPlanningFlowProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('goal-selection');
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [preferences, setPreferences] = useState<MealPreferences | null>(null);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

  const handleGoalSelect = (goalId: string) => {
    setSelectedGoal(goalId);
    setCurrentScreen('preferences');
  };

  const handlePreferencesSubmit = (prefs: MealPreferences) => {
    setPreferences(prefs);
    setCurrentScreen('generating');

    setTimeout(() => {
      setCurrentScreen('meal-plan');
      toast.success('Meal plan generated!', {
        description: 'Your personalized 7-day plan is ready',
      });
    }, 3000);
  };

  const handleMealClick = (meal: Meal) => {
    setSelectedMeal(meal);
    setCurrentScreen('meal-detail');
  };

  const handleRegenerate = () => {
    toast.success('Regenerating meal...', {
      description: 'Finding a new option for you',
    });
    setTimeout(() => {
      setCurrentScreen('meal-plan');
    }, 1500);
  };

  const handleAddAllToCart = () => {
    toast.success('Added to cart!', {
      description: 'All grocery items have been added',
    });
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  return (
    <div className="absolute inset-0 bg-background z-50 flex flex-col">
      <div className="flex-1 overflow-hidden">
        {currentScreen === 'goal-selection' && (
          <GoalSelection onSelectGoal={handleGoalSelect} />
        )}

        {currentScreen === 'preferences' && (
          <PreferencesSetup
            goalId={selectedGoal}
            onBack={() => setCurrentScreen('goal-selection')}
            onGenerate={handlePreferencesSubmit}
          />
        )}

        {currentScreen === 'generating' && <AIGenerating />}

        {currentScreen === 'meal-plan' && preferences && (
          <MealPlanView
            preferences={preferences}
            goalId={selectedGoal}
            onBack={onClose}
            onMealClick={handleMealClick}
            onViewGroceryList={() => setCurrentScreen('grocery-list')}
          />
        )}

        {currentScreen === 'meal-detail' && selectedMeal && (
          <MealDetail
            meal={selectedMeal}
            onBack={() => setCurrentScreen('meal-plan')}
            onRegenerate={handleRegenerate}
          />
        )}

        {currentScreen === 'grocery-list' && (
          <GroceryListFromPlan
            onBack={() => setCurrentScreen('meal-plan')}
            onAddAllToCart={handleAddAllToCart}
          />
        )}

        {currentScreen === 'pantry' && (
          <PantryManagement onBack={() => setCurrentScreen('preferences')} />
        )}
      </div>

      <TabBar activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
