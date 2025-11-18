import { IceCream } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-amber-50">
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <IceCream className="w-8 h-8 text-amber-600" />
              <div>
                <h1 className="text-2xl font-bold text-amber-900">Eiscaffe Gelati</h1>
                <p className="text-xs text-amber-700">Est. 1963</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-amber-900 hover:text-amber-600 transition-colors font-medium">Home</a>
              <a href="#about" className="text-amber-900 hover:text-amber-600 transition-colors font-medium">About</a>
              <a href="#menu" className="text-amber-900 hover:text-amber-600 transition-colors font-medium">Menu</a>
              <a href="#contact" className="text-amber-900 hover:text-amber-600 transition-colors font-medium">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <Hero />
      <About />
      <Menu />
      <Contact />

      <footer className="bg-amber-900 text-amber-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">&copy; 1963-2025 Eiscaffe Gelati. A family tradition since 1963.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
