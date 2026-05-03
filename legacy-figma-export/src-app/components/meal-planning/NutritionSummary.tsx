import { TrendingDown, TrendingUp } from 'lucide-react';

interface NutritionSummaryProps {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  target?: {
    calories: number;
    protein: number;
  };
}

export function NutritionSummary({ calories, protein, carbs, fat, target }: NutritionSummaryProps) {
  const caloriesDiff = target ? calories - target.calories : 0;
  const proteinDiff = target ? protein - target.protein : 0;

  return (
    <div className="bg-card rounded-2xl p-4 border border-border">
      <h3 className="font-semibold mb-3">Daily Nutrition</h3>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Calories</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{calories}</span>
              {target && caloriesDiff !== 0 && (
                <span className={`text-xs flex items-center gap-0.5 ${caloriesDiff > 0 ? 'text-destructive' : 'text-primary'}`}>
                  {caloriesDiff > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(caloriesDiff)}
                </span>
              )}
            </div>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: target ? `${Math.min((calories / target.calories) * 100, 100)}%` : '100%' }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Protein</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{protein}g</span>
              {target && proteinDiff !== 0 && (
                <span className={`text-xs flex items-center gap-0.5 ${proteinDiff < 0 ? 'text-destructive' : 'text-primary'}`}>
                  {proteinDiff > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(proteinDiff)}g
                </span>
              )}
            </div>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-chart-2 rounded-full transition-all"
              style={{ width: target ? `${Math.min((protein / target.protein) * 100, 100)}%` : '100%' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-secondary/50 rounded-xl p-3">
            <div className="text-xs text-muted-foreground mb-1">Carbs</div>
            <div className="font-semibold">{carbs}g</div>
          </div>
          <div className="bg-secondary/50 rounded-xl p-3">
            <div className="text-xs text-muted-foreground mb-1">Fat</div>
            <div className="font-semibold">{fat}g</div>
          </div>
        </div>
      </div>
    </div>
  );
}
