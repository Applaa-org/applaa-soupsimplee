import { Link } from '@tanstack/react-router';
import { Clock, Users, ChefHat } from 'lucide-react';
import { Soup } from '@/data/soups';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface RecipeCardProps {
  soup: Soup;
}

export function RecipeCard({ soup }: RecipeCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-orange-100 hover:border-orange-300">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={soup.image} 
          alt={soup.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <Badge className="bg-white/90 text-orange-700 hover:bg-white">
            {soup.difficulty}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
          {soup.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {soup.description}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-orange-500" />
            <span>{soup.prepTime} + {soup.cookTime}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4 text-orange-500" />
            <span>{soup.servings} servings</span>
          </div>
          <div className="flex items-center space-x-1">
            <ChefHat className="w-4 h-4 text-orange-500" />
            <span>{soup.ingredients.length} ingredients</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-5 pt-0">
        <Link to="/recipes/$slug" params={{ slug: soup.slug }} className="w-full">
          <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
            View Recipe
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}