"use client";

export function DishSpecsFields({
  ingredientsInput,
  setIngredientsInput,
  winePairing,
  setWinePairing,
  calories,
  setCalories,
  prepTime,
  setPrepTime,
}: {
  ingredientsInput: string;
  setIngredientsInput: (v: string) => void;
  winePairing: string;
  setWinePairing: (v: string) => void;
  calories: string;
  setCalories: (v: string) => void;
  prepTime: string;
  setPrepTime: (v: string) => void;
}) {
  return (
    <div className="rounded-xl border border-[#ECE5D6] bg-white/70 p-4 space-y-3">
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#6E7569]">
        Culinary Specifications &amp; Sommelier Pairing (Optional)
      </div>

      <div>
        <label className="block text-[11px] font-medium text-[#5A6355] mb-1">
          Key Ingredients (comma separated)
        </label>
        <input
          type="text"
          placeholder="e.g. Acquerello Rice, Wild Porcini, Aged 24m Parmesan"
          value={ingredientsInput}
          onChange={(e) => setIngredientsInput(e.target.value)}
          className="w-full rounded-lg border border-[#D5C9B3] bg-white px-3 py-1.5 text-xs text-[#1C241B] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-medium text-[#5A6355] mb-1">
            Wine Pairing
          </label>
          <input
            type="text"
            placeholder="e.g. Massaya Gold Reserve"
            value={winePairing}
            onChange={(e) => setWinePairing(e.target.value)}
            className="w-full rounded-lg border border-[#D5C9B3] bg-white px-3 py-1.5 text-xs text-[#1C241B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-[#5A6355] mb-1">
            Calories
          </label>
          <input
            type="text"
            placeholder="e.g. 520 kcal"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            className="w-full rounded-lg border border-[#D5C9B3] bg-white px-3 py-1.5 text-xs text-[#1C241B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-[#5A6355] mb-1">
            Prep Time
          </label>
          <input
            type="text"
            placeholder="e.g. 15 mins"
            value={prepTime}
            onChange={(e) => setPrepTime(e.target.value)}
            className="w-full rounded-lg border border-[#D5C9B3] bg-white px-3 py-1.5 text-xs text-[#1C241B] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
