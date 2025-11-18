import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/ice-cream-cover.jpg")',
        }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-tight drop-shadow-lg">
          Eiscaffe Gelati
        </h1>
        <p className="text-3xl md:text-4xl text-amber-200 mb-2 font-light italic drop-shadow-md">
          Dal 1963
        </p>
        <div className="w-32 h-1 bg-amber-400 mx-auto mb-8"></div>
        <p className="text-xl md:text-2xl text-white mb-12 leading-relaxed drop-shadow-md">
          Authentic Italian ice cream, cornetti & coffee<br />
          <span className="text-lg">A family tradition in Bad Urach</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#menu"
            className="px-8 py-4 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            View Our Menu
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white text-amber-900 border-2 border-white rounded-lg font-semibold hover:bg-amber-50 transition-all"
          >
            Visit Us
          </a>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white" />
      </a>
    </section>
  );
}
