export interface Soup {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Very Easy';
  ingredients: {
    amount: string;
    item: string;
  }[];
  steps: string[];
  tips?: string;
}

export const soups: Soup[] = [
  {
    id: 1,
    title: "Creamy Tomato Basil Soup",
    slug: "creamy-tomato-basil-soup",
    description: "A velvety smooth tomato soup with fresh basil, perfect for cozy evenings. Ready in under 30 minutes!",
    image: "https://images.unsplash.com/photo-1547592166-23ac4534441b?w=800&h=600&fit=crop",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: 4,
    difficulty: "Very Easy",
    ingredients: [
      { amount: "2 cans", item: "Crushed tomatoes (28 oz each)" },
      { amount: "1 cup", item: "Heavy cream" },
      { amount: "1/2 cup", item: "Fresh basil, chopped" },
      { amount: "1", item: "Onion, diced" },
      { amount: "3 cloves", item: "Garlic, minced" },
      { amount: "2 tbsp", item: "Butter" },
      { amount: "1 tsp", item: "Sugar" },
      { amount: "Salt & pepper", item: "To taste" }
    ],
    steps: [
      "Melt butter in a large pot over medium heat. Add diced onion and cook until soft, about 5 minutes.",
      "Add minced garlic and cook for another minute until fragrant.",
      "Pour in crushed tomatoes and sugar. Stir well and bring to a gentle simmer.",
      "Reduce heat to low and let simmer for 15 minutes, stirring occasionally.",
      "Remove from heat, stir in heavy cream and fresh basil. Season with salt and pepper to taste. Serve warm!"
    ],
    tips: "For extra creaminess, use an immersion blender to smooth out any chunks. Pair with grilled cheese for the ultimate comfort meal."
  },
  {
    id: 2,
    title: "Classic Chicken Noodle Soup",
    slug: "classic-chicken-noodle-soup",
    description: "The ultimate comfort food with tender chicken, egg noodles, and vegetables in a savory broth.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 6,
    difficulty: "Very Easy",
    ingredients: [
      { amount: "2 cups", item: "Cooked chicken, shredded" },
      { amount: "6 cups", item: "Chicken broth" },
      { amount: "2 cups", item: "Egg noodles" },
      { amount: "2 carrots", item: "Sliced" },
      { amount: "2 stalks", item: "Celery, sliced" },
      { amount: "1", item: "Onion, diced" },
      { amount: "2 cloves", item: "Garlic, minced" },
      { amount: "1 tsp", item: "Dried thyme" }
    ],
    steps: [
      "In a large pot, sauté onion, carrots, and celery in a little oil until softened, about 5 minutes.",
      "Add garlic and thyme, cook for 1 minute until fragrant.",
      "Pour in chicken broth and bring to a boil.",
      "Add egg noodles and cook for 8 minutes until tender.",
      "Stir in shredded chicken and simmer for 2 more minutes. Season with salt and pepper. Serve hot!"
    ],
    tips: "Use rotisserie chicken for a quick shortcut. Add a squeeze of fresh lemon juice right before serving for brightness."
  },
  {
    id: 3,
    title: "Hearty Potato Leek Soup",
    slug: "hearty-potato-leek-soup",
    description: "A creamy, comforting soup with tender potatoes and mild leeks. Simple ingredients, amazing flavor.",
    image: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=800&h=600&fit=crop",
    prepTime: "10 min",
    cookTime: "30 min",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { amount: "4 large", item: "Potatoes, diced" },
      { amount: "3 large", item: "Leeks, white parts only, sliced" },
      { amount: "4 cups", item: "Vegetable or chicken broth" },
      { amount: "1 cup", item: "Heavy cream or milk" },
      { amount: "3 tbsp", item: "Butter" },
      { amount: "2 cloves", item: "Garlic, minced" },
      { amount: "1/2 tsp", item: "Dried thyme" },
      { amount: "Salt & pepper", item: "To taste" }
    ],
    steps: [
      "Melt butter in a large pot over medium heat. Add sliced leeks and cook until soft, about 8 minutes.",
      "Add garlic and thyme, cook for 1 minute.",
      "Add diced potatoes and broth. Bring to a boil, then reduce heat and simmer for 20 minutes until potatoes are tender.",
      "Use a potato masher to slightly mash some potatoes for creaminess, or blend for smooth soup.",
      "Stir in cream, season with salt and pepper. Simmer for 2 more minutes and serve!"
    ],
    tips: "Make sure to wash leeks thoroughly to remove any dirt between layers. For a lighter version, use milk instead of cream."
  },
  {
    id: 4,
    title: "Spicy Butternut Squash Soup",
    slug: "spicy-butternut-squash-soup",
    description: "Roasted butternut squash blended with warm spices and a hint of cayenne for a cozy kick.",
    image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800&h=600&fit=crop",
    prepTime: "10 min",
    cookTime: "35 min",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { amount: "1 large", item: "Butternut squash, peeled and cubed" },
      { amount: "4 cups", item: "Vegetable broth" },
      { amount: "1/2 cup", item: "Coconut milk" },
      { amount: "1", item: "Onion, diced" },
      { amount: "2 cloves", item: "Garlic, minced" },
      { amount: "1 tsp", item: "Curry powder" },
      { amount: "1/4 tsp", item: "Cayenne pepper" },
      { amount: "2 tbsp", item: "Olive oil" }
    ],
    steps: [
      "Heat olive oil in a large pot over medium heat. Add onion and cook until soft, 5 minutes.",
      "Add garlic, curry powder, and cayenne. Cook for 1 minute until fragrant.",
      "Add cubed squash and vegetable broth. Bring to a boil, then reduce heat and simmer for 25 minutes until squash is tender.",
      "Use an immersion blender to puree the soup until smooth and creamy.",
      "Stir in coconut milk and season with salt and pepper. Serve warm, garnished with pumpkin seeds if desired."
    ],
    tips: "Roasting the squash first adds deeper flavor, but boiling works perfectly for a quicker version. Adjust cayenne to your spice preference."
  },
  {
    id: 5,
    title: "Quick Minestrone Soup",
    slug: "quick-minestrone-soup",
    description: "A hearty Italian-style soup loaded with vegetables, beans, and pasta in a tomato-based broth.",
    image: "https://images.unsplash.com/photo-1547592166-23ac4534441b?w=800&h=600&fit=crop",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 6,
    difficulty: "Very Easy",
    ingredients: [
      { amount: "1 can", item: "Kidney beans, drained" },
      { amount: "1 can", item: "Diced tomatoes" },
      { amount: "4 cups", item: "Vegetable broth" },
      { amount: "1 cup", item: "Small pasta shells" },
      { amount: "2 carrots", item: "Diced" },
      { amount: "2 stalks", item: "Celery, diced" },
      { amount: "1 zucchini", item: "Diced" },
      { amount: "2 cups", item: "Fresh spinach" }
    ],
    steps: [
      "In a large pot, sauté carrots and celery in olive oil for 5 minutes until slightly softened.",
      "Add diced tomatoes, vegetable broth, and kidney beans. Bring to a boil.",
      "Add pasta and cook for 8 minutes until al dente.",
      "Add zucchini and cook for 3 more minutes.",
      "Stir in fresh spinach and cook until wilted, about 1 minute. Season with salt and pepper. Serve with crusty bread!"
    ],
    tips: "Add a can of cannellini beans for extra protein. This soup tastes even better the next day as flavors meld together."
  },
  {
    id: 6,
    title: "Creamy Mushroom Soup",
    slug: "creamy-mushroom-soup",
    description: "Earthy mushrooms in a rich, creamy broth. Elegant enough for dinner, easy enough for weeknights.",
    image: "https://images.unsplash.com/photo-1547592166-23ac4534441b?w=800&h=600&fit=crop",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      { amount: "1 lb", item: "Mushrooms, sliced" },
      { amount: "4 cups", item: "Chicken or vegetable broth" },
      { amount: "1 cup", item: "Heavy cream" },
      { amount: "1", item: "Onion, diced" },
      { amount: "3 cloves", item: "Garlic, minced" },
      { amount: "3 tbsp", item: "Butter" },
      { amount: "2 tbsp", item: "Flour" },
      { amount: "1/2 cup", item: "Fresh parsley, chopped" }
    ],
    steps: [
      "Melt butter in a large pot over medium-high heat. Add mushrooms and cook until browned, about 8 minutes.",
      "Add onion and cook until soft, 3 minutes. Add garlic and cook for 1 minute.",
      "Sprinkle flour over vegetables and stir for 1 minute to cook off raw flour taste.",
      "Slowly pour in broth while stirring constantly. Bring to a simmer and cook for 10 minutes.",
      "Stir in heavy cream and fresh parsley. Season with salt and pepper. Simmer for 2 more minutes and serve!"
    ],
    tips: "Use a mix of mushroom varieties like cremini, shiitake, and button for deeper flavor. A splash of white wine adds nice acidity."
  },
  {
    id: 7,
    title: "Simple Lentil Soup",
    slug: "simple-lentil-soup",
    description: "Nutritious red lentils cooked with aromatic vegetables in a flavorful broth. Healthy and delicious!",
    image: "https://images.unsplash.com/photo-1547592166-23ac4534441b?w=800&h=600&fit=crop",
    prepTime: "10 min",
    cookTime: "30 min",
    servings: 4,
    difficulty: "Very Easy",
    ingredients: [
      { amount: "1 cup", item: "Red lentils, rinsed" },
      { amount: "6 cups", item: "Vegetable broth" },
      { amount: "1", item: "Carrot, diced" },
      { amount: "1", item: "Onion, diced" },
      { amount: "2 stalks", item: "Celery, diced" },
      { amount: "2 cloves", item: "Garlic, minced" },
      { amount: "1 tsp", item: "Cumin" },
      { amount: "1/2 tsp", item: "Turmeric" }
    ],
    steps: [
      "In a large pot, sauté onion, carrot, and celery in olive oil for 5 minutes.",
      "Add garlic, cumin, and turmeric. Cook for 1 minute until fragrant.",
      "Add rinsed lentils and vegetable broth. Bring to a boil.",
      "Reduce heat to low, cover, and simmer for 25 minutes until lentils are tender.",
      "Season with salt and pepper. The soup will naturally thicken as lentils cook. Serve with a squeeze of lemon!"
    ],
    tips: "Red lentils cook faster than other varieties and break down nicely for a creamy texture. No need to soak them beforehand."
  },
  {
    id: 8,
    title: "Cozy Corn Chowder",
    slug: "cozy-corn-chowder",
    description: "Creamy chowder loaded with sweet corn, potatoes, and bacon. A bowl of pure comfort food.",
    image: "https://images.unsplash.com/photo-1547592166-23ac4534441b?w=800&h=600&fit=crop",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: 6,
    difficulty: "Easy",
    ingredients: [
      { amount: "4 cups", item: "Fresh or frozen corn" },
      { amount: "3 large", item: "Potatoes, diced" },
      { amount: "4 cups", item: "Chicken broth" },
      { amount: "1 cup", item: "Heavy cream" },
      { amount: "4 strips", item: "Bacon, cooked and crumbled" },
      { amount: "1", item: "Onion, diced" },
      { amount: "2 cloves", item: "Garlic, minced" },
      { amount: "2 tbsp", item: "Butter" }
    ],
    steps: [
      "Cook bacon in a large pot until crispy. Remove and set aside, leaving 1 tablespoon bacon grease.",
      "Add butter to the pot. Sauté onion in butter and bacon grease for 5 minutes until soft.",
      "Add garlic and cook for 1 minute. Add diced potatoes and chicken broth.",
      "Bring to a boil, then reduce heat and simmer for 20 minutes until potatoes are tender.",
      "Stir in corn and heavy cream. Simmer for 5 more minutes. Top with crumbled bacon and serve!"
    ],
    tips: "For extra flavor, use the bacon grease instead of butter. Add a pinch of smoked paprika for a smoky depth."
  }
];

export const categories = [
  { id: 1, name: "All Soups", count: 8, color: "bg-orange-500" },
  { id: 2, name: "Creamy", count: 4, color: "bg-yellow-500" },
  { id: 3, name: "Vegetarian", count: 5, color: "bg-green-500" },
  { id: 4, name: "Quick & Easy", count: 6, color: "bg-blue-500" }
];