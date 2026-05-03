import OpenAI from "npm:openai@6.34.0";

type MealPlannerInput = {
  goal: "weight_loss" | "muscle_gain" | "family_meals" | "budget_meals" | "healthy_eating";
  period: "1_day" | "1_week" | "2_weeks" | "1_month";
  householdSize: number;
  dietaryPreferences: string[];
  allergies: string[];
  budgetCents?: number;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type"
};

const mealPlanSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    title: { type: "string" },
    goal: {
      type: "string",
      enum: ["weight_loss", "muscle_gain", "family_meals", "budget_meals", "healthy_eating"]
    },
    period: { type: "string", enum: ["1_day", "1_week", "2_weeks", "1_month"] },
    meals: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          day: { type: "integer" },
          mealType: { type: "string", enum: ["breakfast", "lunch", "dinner", "snack"] },
          name: { type: "string" },
          summary: { type: "string" },
          prepMinutes: { type: "integer" },
          servings: { type: "integer" },
          caloriesEstimate: { type: "integer" },
          proteinGramsEstimate: { type: "integer" },
          ingredients: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                name: { type: "string" },
                quantity: { type: "number" },
                unit: { type: "string" },
                productQuery: { type: "string" }
              },
              required: ["name", "quantity", "unit", "productQuery"]
            }
          },
          steps: { type: "array", items: { type: "string" } }
        },
        required: [
          "day",
          "mealType",
          "name",
          "summary",
          "prepMinutes",
          "servings",
          "caloriesEstimate",
          "proteinGramsEstimate",
          "ingredients",
          "steps"
        ]
      }
    },
    groceryItems: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          name: { type: "string" },
          quantity: { type: "number" },
          unit: { type: "string" },
          productQuery: { type: "string" }
        },
        required: ["name", "quantity", "unit", "productQuery"]
      }
    }
  },
  required: ["title", "goal", "period", "meals", "groceryItems"]
} as const;

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const input = (await request.json()) as MealPlannerInput;
    const openai = new OpenAI({ apiKey: Deno.env.get("OPENAI_API_KEY") });

    const response = await openai.responses.create({
      model: "gpt-5.4-mini",
      input: [
        {
          role: "system",
          content:
            "You are a practical grocery meal planner. Create realistic meals from normal grocery-store items. Avoid allergens, respect dietary preferences, respect budget when provided, and keep ingredients easy to fulfill."
        },
        {
          role: "user",
          content: JSON.stringify(input)
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: "meal_plan",
          strict: true,
          schema: mealPlanSchema
        }
      }
    });

    const content = response.output_text;
    if (!content) {
      throw new Error("OpenAI returned an empty meal plan.");
    }

    return new Response(content, {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json"
      }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json"
        }
      }
    );
  }
});
