import { Link, useParams } from '@tanstack/react-router';
import { soups } from '@/data/soups';
import { ArrowLeft, Clock, Users, ChefHat, Heart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

const RecipeDetail = () => {
  const { slug } = useParams({ from: '/recipes/$slug' });
  const soup = soups.find(s => s.slug === slug);

  if (!soup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Recipe Not Found</h1>
          <Link to="/recipes">
            <Button className="bg-orange-500 hover:bg-orange-600">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Recipes
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link to="/">
                <BreadcrumbLink>Home</BreadcrumbLink>
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <Link to="/recipes">
                <BreadcrumbLink>Recipes</BreadcrumbLink>
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{soup.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Link to="/recipes">
          <Button variant="ghost" className="mb-6 text-orange-600 hover:text-orange-700 hover:bg-orange-50">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Recipes
          </Button>
        </Link>

        {/* Recipe Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="relative">
            <img 
              src={soup.image} 
              alt={soup.title}
              className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-xl"
            />
            <Badge className="absolute top-4 right-4 bg-white/90 text-orange-700 text-lg px-4 py-2">
              {soup.difficulty}
            </Badge>
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              {soup.title}
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              {soup.description}
            </p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card className="border-orange-100">
                <CardContent className="p-4 text-center">
                  <Clock className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Prep</p>
                  <p className="font-bold text-gray-800">{soup.prepTime}</p>
                </CardContent>
              </Card>
              <Card className="border-orange-100">
                <CardContent className="p-4 text-center">
                  <Clock className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Cook</p>
                  <p className="font-bold text-gray-800">{soup.cookTime}</p>
                </CardContent>
              </Card>
              <Card className="border-orange-100">
                <CardContent className="p-4 text-center">
                  <Users className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Serves</p>
                  <p className="font-bold text-gray-800">{soup.servings}</p>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                <Heart className="mr-2 w-4 h-4" />
                Save Recipe
              </Button>
              <Button variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-50">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Ingredients and Steps */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Ingredients */}
          <Card className="border-orange-100">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <ChefHat className="w-6 h-6 text-orange-500 mr-2" />
                Ingredients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {soup.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">
                      <span className="font-semibold text-orange-700">{ingredient.amount}</span>
                      {' '}{ingredient.item}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Steps */}
          <Card className="border-orange-100">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <Clock className="w-6 h-6 text-orange-500 mr-2" />
                Instructions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-6">
                {soup.steps.map((step, index) => (
                  <li key={index} className="flex">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 leading-relaxed pt-1">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        {soup.tips && (
          <>
            <Separator className="my-8" />
            <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
              <CardHeader>
                <CardTitle className="text-xl text-orange-800">Chef's Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {soup.tips}
                </p>
              </CardContent>
            </Card>
          </>
        )}

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-sm text-orange-700 text-center">
            <strong>Disclaimer:</strong> This recipe is for cooking guidance only. Please exercise caution when handling hot ingredients and cooking equipment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;