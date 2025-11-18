import { IceCream, Coffee, UtensilsCrossed } from 'lucide-react';

export default function About() {
  const specialties = [
    {
      icon: IceCream,
      title: 'Artisan Gelato',
      description: 'Handcrafted Italian ice cream made fresh daily with premium ingredients and traditional techniques passed down through generations.',
      image: '/ice-cream 1.jpg'
    },
    {
      icon: Coffee,
      title: 'Italian Coffee',
      description: 'Rich espresso, creamy cappuccinos, and authentic Italian coffee drinks prepared by skilled baristas who know the art of perfect coffee.',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: UtensilsCrossed,
      title: 'Fresh Cornetti',
      description: 'Traditional Italian breakfast pastries baked fresh, filled with custard cream, chocolate, or apricot marmalade - just like in Italy.',
      image: '/Cornetti mit Crema pasticcera.jpg'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-amber-900 mb-4">Our Story</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-amber-800 max-w-3xl mx-auto leading-relaxed">
            Since 1963, Eiscaffe Gelati has been bringing authentic Italian flavors
            to the heart of Bad Urach. Our family recipes and traditional methods
            ensure every scoop, every cornetto, and every cup of coffee is made with love.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {specialties.map((specialty, index) => {
            const Icon = specialty.icon;
            return (
              <div key={index} className="rounded-xl overflow-hidden hover:shadow-xl transition-shadow bg-white border border-amber-100">
                <div
                  className="w-full h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url("${specialty.image}")` }}
                ></div>
                <div className="p-8 text-center">
                  <div className="inline-block p-4 bg-amber-100 rounded-full mb-4 -mt-16 relative bg-gradient-to-br from-amber-100 to-orange-100">
                    <Icon className="w-12 h-12 text-amber-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900 mb-3">{specialty.title}</h3>
                  <p className="text-amber-700 leading-relaxed">
                    {specialty.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
