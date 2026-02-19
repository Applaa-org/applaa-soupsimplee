import { Heart, Soup, Target, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl mb-6 shadow-lg">
            <Soup className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About SoupSimple
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Making home cooking accessible, one bowl at a time
          </p>
        </div>

        {/* Our Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="border-orange-100 shadow-lg">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  SoupSimple was born from a simple belief: everyone deserves to enjoy a warm, home-cooked meal without the stress of complicated recipes or hard-to-find ingredients.
                </p>
                <p>
                  We noticed that many people wanted to cook but felt intimidated by lengthy ingredient lists and complex techniques. So we set out to create a collection of recipes that are:
                </p>
                <ul className="list-none space-y-2 mt-4">
                  <li className="flex items-start">
                    <Heart className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Simple enough for beginners</span>
                  </li>
                  <li className="flex items-start">
                    <Heart className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Quick enough for busy weeknights</span>
                  </li>
                  <li className="flex items-start">
                    <Heart className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Delicious enough to impress everyone</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Our Values */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-orange-100 hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Simplicity First</h3>
                <p className="text-gray-600">
                  We believe the best recipes are the ones anyone can make. No fancy techniques, just delicious results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-100 hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Made with Love</h3>
                <p className="text-gray-600">
                  Every recipe is crafted with care, tested in real kitchens, and designed to bring joy to your table.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-100 hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Community Focused</h3>
                <p className="text-gray-600">
                  We're building a community of home cooks who support and inspire each other on their culinary journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-none">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl leading-relaxed opacity-95">
                To empower everyone to create delicious, comforting meals at home by providing simple, accessible recipes that bring families together around the table.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;