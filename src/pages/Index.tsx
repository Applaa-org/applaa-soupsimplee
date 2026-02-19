import { Link } from '@tanstack/react-router';
import { ArrowRight, Soup, Clock, Heart } from 'lucide-react';
import { soups } from '@/data/soups';
import { RecipeCard } from '@/components/RecipeCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Index = () => {
  const featuredSoups = soups.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/50 to-amber-100/50" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
              <Soup className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-orange-700">Simple, Cozy, Delicious</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Warm Your Soul with
              <span className="block bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
                Simple Soups
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Discover easy one-pot soup recipes with minimal ingredients. Perfect for beginners, ready in minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/recipes">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8">
                  Browse Recipes
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-orange-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Quick & Easy</h3>
                <p className="text-gray-600">Most recipes ready in under 45 minutes with simple steps anyone can follow.</p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Soup className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Few Ingredients</h3>
                <p className="text-gray-600">Simple recipes with ingredients you likely already have in your kitchen.</p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Beginner Friendly</h3>
                <p className="text-gray-600">Clear instructions with maximum 5 steps. Perfect for cooking newbies!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Featured Soups
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Try these crowd favorites to get started on your soup-making journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredSoups.map((soup) => (
              <RecipeCard key={soup.id} soup={soup} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/recipes">
              <Button size="lg" variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50">
                View All Recipes
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Cooking?
          </h2>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Start with our easiest recipes and build your confidence in the kitchen
          </p>
          <Link to="/recipes">
            <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-orange-50 px-8">
              Explore All Recipes
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;