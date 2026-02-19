import { MadeWithApplaa } from './made-with-applaa';
import { Soup } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-orange-50 to-amber-50 border-t border-orange-100 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
              <Soup className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-semibold text-orange-800">SoupSimple</span>
          </div>
          
          <div className="text-sm text-orange-600/70">
            <p>Simple recipes for cozy moments</p>
          </div>
          
          <MadeWithApplaa />
        </div>
        
        <div className="mt-6 pt-6 border-t border-orange-200/50 text-center text-xs text-orange-500/60">
          <p>© 2024 SoupSimple. Cooking guidance only. Please exercise caution when cooking.</p>
        </div>
      </div>
    </footer>
  );
}