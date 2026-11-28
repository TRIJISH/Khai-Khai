export type DishCategory =
  | 'All'
  | 'Traditional Thali'
  | 'North Kolkata'
  | 'East Bengal'
  | 'Fish & Seafood'
  | 'Mutton & Chicken'
  | 'Vegetarian'
  | 'Desserts & Mishti'
  | 'Chef Specials';

export type DietaryPreference = 'All' | 'Veg' | 'Non-Veg';

export interface MenuDish {
  id: string;
  name: string;
  bengaliName: string;
  category: Exclude<DishCategory, 'All'>;
  secondaryCategories?: Exclude<DishCategory, 'All'>[];
  dietary: 'Veg' | 'Non-Veg';
  priceLabel: string;
  description: string;
  heritageNote: string;
  isChefSpecial?: boolean;
}

export function filterMenuDishes(
  dishes: readonly MenuDish[],
  category: DishCategory,
  dietary: DietaryPreference,
  searchQuery: string
): MenuDish[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return dishes.filter((dish) => {
    const matchesCategory =
      category === 'All' ||
      dish.category === category ||
      Boolean(dish.secondaryCategories?.includes(category)) ||
      (category === 'Chef Specials' && Boolean(dish.isChefSpecial));

    if (!matchesCategory) return false;

    const matchesDietary =
      dietary === 'All' || dish.dietary === dietary;

    if (!matchesDietary) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      dish.name,
      dish.bengaliName,
      dish.category,
      dish.description,
      dish.heritageNote,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
