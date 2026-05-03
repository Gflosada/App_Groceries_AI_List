import { ChevronLeft, Clock, Users, Flame, Droplet, Share2, Heart, RefreshCw } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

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

interface MealDetailProps {
  meal: Meal;
  onBack: () => void;
  onRegenerate: () => void;
}

const ingredients = [
  { name: 'Salmon fillet', amount: '6 oz', checked: false },
  { name: 'Quinoa', amount: '1/2 cup', checked: false },
  { name: 'Olive oil', amount: '1 tbsp', checked: false },
  { name: 'Lemon', amount: '1', checked: false },
  { name: 'Garlic', amount: '2 cloves', checked: false },
  { name: 'Fresh dill', amount: '2 tbsp', checked: false },
  { name: 'Cherry tomatoes', amount: '1 cup', checked: false },
  { name: 'Cucumber', amount: '1/2', checked: false },
];

const instructions = [
  'Rinse quinoa and cook according to package directions',
  'Season salmon with salt, pepper, and minced garlic',
  'Heat olive oil in a pan over medium-high heat',
  'Cook salmon for 4-5 minutes per side until golden',
  'Dice cucumber and halve cherry tomatoes',
  'Toss vegetables with lemon juice and dill',
  'Serve salmon over quinoa with vegetable salad',
];

export function MealDetail({ meal, onBack, onRegenerate }: MealDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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

  const imageHeight = Math.max(120, 256 - scrollY * 0.8);
  const imageOpacity = Math.max(0.3, 1 - scrollY / 200);
  const titleScale = Math.min(1.2, 1 + scrollY / 400);

  return (
    <div className="flex flex-col h-full bg-background">
      <div
        className="relative transition-all duration-300"
        style={{ height: `${imageHeight}px` }}
      >
        <img
          src={meal.image}
          alt={meal.name}
          className="w-full h-full object-cover transition-all duration-300"
          style={{ opacity: imageOpacity }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform"
          style={{ marginTop: 'env(safe-area-inset-top, 0)' }}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="absolute top-4 right-4 flex gap-2" style={{ marginTop: 'env(safe-area-inset-top, 0)' }}>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-destructive text-destructive' : ''}`} />
          </button>
          <button className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 pb-40">
        <div className="py-4">
          <span
            className="text-xs font-medium text-primary uppercase tracking-wide transition-all duration-300"
            style={{ fontSize: scrollY > 50 ? '10px' : '12px' }}
          >
            {meal.type}
          </span>
          <h1
            className="font-semibold mb-4 transition-all duration-300"
            style={{
              fontSize: scrollY > 50 ? '28px' : '24px',
              transform: `scale(${titleScale})`,
              transformOrigin: 'left center',
            }}
          >
            {meal.name}
          </h1>

          <div className="grid grid-cols-4 gap-3 mb-6">
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <Clock className="w-5 h-5 mx-auto mb-1 text-primary" />
              <div className="font-semibold text-sm">{meal.cookTime}</div>
              <div className="text-xs text-muted-foreground">min</div>
            </div>
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <Users className="w-5 h-5 mx-auto mb-1 text-primary" />
              <div className="font-semibold text-sm">2</div>
              <div className="text-xs text-muted-foreground">servings</div>
            </div>
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <Flame className="w-5 h-5 mx-auto mb-1 text-primary" />
              <div className="font-semibold text-sm">{meal.calories}</div>
              <div className="text-xs text-muted-foreground">cal</div>
            </div>
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <Droplet className="w-5 h-5 mx-auto mb-1 text-primary" />
              <div className="font-semibold text-sm">{meal.protein}g</div>
              <div className="text-xs text-muted-foreground">protein</div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="font-semibold mb-3">Ingredients</h2>
            <div className="bg-card rounded-2xl p-4 border border-border space-y-2">
              {ingredients.map((ingredient, idx) => (
                <div key={idx} className="flex items-center justify-between py-1.5">
                  <span className="text-sm">{ingredient.name}</span>
                  <span className="text-sm font-medium text-muted-foreground">{ingredient.amount}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h2 className="font-semibold mb-3">Instructions</h2>
            <div className="space-y-3">
              {instructions.map((instruction, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-medium text-sm">
                    {idx + 1}
                  </div>
                  <p className="text-sm leading-relaxed pt-0.5">{instruction}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-4">
            <h3 className="font-semibold mb-2">Nutritional Info</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Carbs</span>
                <span className="font-medium">32g</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Fat</span>
                <span className="font-medium">18g</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Fiber</span>
                <span className="font-medium">6g</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sugar</span>
                <span className="font-medium">4g</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border p-4 pb-20 z-40">
        <div className="flex gap-2">
          <button
            onClick={onRegenerate}
            className="flex-1 bg-secondary text-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Regenerate
          </button>
          <button className="flex-1 bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform">
            Add to List
          </button>
        </div>
      </div>
    </div>
  );
}
