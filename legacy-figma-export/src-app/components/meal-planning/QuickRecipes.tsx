import { Clock, Flame, ChevronRight } from 'lucide-react';

interface QuickRecipe {
  id: string;
  name: string;
  image: string;
  cookTime: number;
  calories: number;
  difficulty: 'easy' | 'medium';
}

interface QuickRecipesProps {
  onSelectRecipe: (recipeId: string) => void;
}

const quickRecipes: QuickRecipe[] = [
  {
    id: '1',
    name: 'Overnight Oats',
    image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400&q=80',
    cookTime: 5,
    calories: 280,
    difficulty: 'easy',
  },
  {
    id: '2',
    name: 'Protein Smoothie Bowl',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80',
    cookTime: 10,
    calories: 320,
    difficulty: 'easy',
  },
  {
    id: '3',
    name: 'Veggie Stir Fry',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80',
    cookTime: 15,
    calories: 380,
    difficulty: 'easy',
  },
  {
    id: '4',
    name: 'Chicken Buddha Bowl',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    cookTime: 20,
    calories: 420,
    difficulty: 'medium',
  },
];

export function QuickRecipes({ onSelectRecipe }: QuickRecipesProps) {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold">Quick Recipes</h2>
        <span className="text-sm text-primary font-medium">View All</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {quickRecipes.map((recipe) => (
          <button
            key={recipe.id}
            onClick={() => onSelectRecipe(recipe.id)}
            className="bg-card rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform text-left"
          >
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-32 object-cover bg-secondary"
            />
            <div className="p-3">
              <h3 className="font-medium text-sm mb-2 line-clamp-1">{recipe.name}</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {recipe.cookTime}m
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  {recipe.calories}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
