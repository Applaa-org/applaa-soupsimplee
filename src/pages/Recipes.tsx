import { soups, categories } from '@/data/soups';
import { RecipeCard } from '@/components/RecipeCard';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

const Recipes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Soups');

  const filteredSoups = soups.filter(soup => {
    const matchesSearch = soup.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         soup.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Soups' || 
                           (selectedCategory === 'Vegetarian' && !soup.title.toLowerCase().includes('chicken') && !soup.title.toLowerCase().includes('bacon')) ||
                           (selectedCategory === 'Creamy' && (soup.title.toLowerCase().includes('cream') || soup.title.toLowerCase().includes('chowder'))) ||
                           (selectedCategory === 'Quick & Easy' && soup.difficulty === 'Very Easy');
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            All Soup Recipes
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Browse our collection of simple, delicious one-pot soups
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 border-orange-200 focus:border-orange-400"
            />
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.name ? "default" : "outline"}
                className={
                  selectedCategory === category.name
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "border-orange-200 text-gray-700 hover:bg-orange-50 hover:border-orange-300"
                }
                onClick={() => setSelectedCategory(category.name)}
              >
                {category.name}
                <Badge variant="secondary" className="ml-2 bg-white/20">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-8">
          <p className="text-gray-600">
            Showing {filteredSoups.length} {filteredSoups.length === 1 ? 'recipe' : 'recipes'}
          </p>
        </div>

        {/* Recipe Grid */}
        {filteredSoups.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSoups.map((soup) => (
              <RecipeCard key={soup.id} soup={soup} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No recipes found. Try a different search or category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recipes;