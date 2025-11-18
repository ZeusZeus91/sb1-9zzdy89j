import { Star } from 'lucide-react';

export default function Menu() {
  const breakfast = {
    title: "Italian Breakfast - Cornetti",
    items: [
      { name: "Cornetto with Crema Pasticcera", price: "2,50", image: "/Cornetti mit Crema pasticcera.jpg" },
      { name: "Cornetto with Chocolate", price: "2,50", image: "/CORNETTI mit Schokolade.jpg" },
      { name: "Cornetto with Apricot Marmalade", price: "2,50", image: "https://images.pexels.com/photos/5733390/pexels-photo-5733390.jpeg?auto=compress&cs=tinysrgb&w=600" },
    ]
  };

  const warmDrinks = {
    title: "Warme Getränke (Warm Drinks)",
    items: [
      { name: "Kaffee, Tasse", price: "2,90", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Koffeinfreier Caffè, Tasse", price: "3,00", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Cappuccino", price: "3,50", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Latte Macchiato", price: "3,50", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Milch Kaffee", price: "3,50", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Affogato Caffè", price: "4,00", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Espresso", price: "2,50", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Espresso Macchiato", price: "2,90", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Doppelter Espresso Macchiato", price: "3,90", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Espresso mit Sahne", price: "3,20", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Doppelter Espresso", price: "3,10", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Doppelter Espresso mit Sahne", price: "3,90", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Heiße Schokolade", price: "3,50", image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Schokespresso", price: "5,20", description: "Hot chocolate with espresso and cream", image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600" },
    ]
  };

  const aperitifs = {
    title: "Italian Aperitifs",
    items: [
      { name: "Aperol Spritz", price: "5,50", description: "Classic Italian aperitif with Prosecco, Aperol, and a splash of soda", image: "https://images.pexels.com/photos/3246812/pexels-photo-3246812.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Campari Soda", price: "4,50", description: "Refreshing Campari mixed with soda water", image: "https://images.pexels.com/photos/3246812/pexels-photo-3246812.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Puccino", price: "6,00", description: "Prosecco with peach liqueur and fresh fruit", image: "https://images.pexels.com/photos/3246812/pexels-photo-3246812.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Negroni", price: "6,50", description: "Classic Italian cocktail with gin, Campari, and vermouth", image: "https://images.pexels.com/photos/3246812/pexels-photo-3246812.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Bellini", price: "6,00", description: "Prosecco with fresh peach puree", image: "https://images.pexels.com/photos/3246812/pexels-photo-3246812.jpeg?auto=compress&cs=tinysrgb&w=600" },
    ]
  };

  const specialties = {
    title: "Specialties",
    items: [
      { name: "Bubble Waffel", description: "with powdered sugar + your choice of filling", price: "3,50", image: "bubble-waffles.jpg", extras: "Fresh fruits €0,50 | Toppings €0,50 | Sauces €0,50 | Cream €1,00" },
      { name: "Crêpe", description: "with powdered sugar + your choice of filling", price: "3,50", image: "crepes-erdbeeren-nutella.jpg", extras: "Fresh fruits €0,50 | Toppings €0,50 | Sauces €0,50 | Cream €1,00" },
      { name: "Apfelstrudel", description: "with vanilla ice cream, vanilla sauce and cream", price: "6,90", image: "einfacher-apfelstrudel.jpg" },
    ]
  };

  const frozenYoghurt = {
    title: "Frozen Joghurt",
    items: [
      { name: "Large Portion", price: "5,00", image: "https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Small Portion", price: "4,00", image: "https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=600" },
    ]
  };

  const iceCream = {
    title: "Ice Cream (Eis)",
    subtitle: "Extra charge for glass cone: €1",
    items: [
      { name: "1 Kugel", price: "1,70", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "2 Kugeln", price: "3,40", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Premium Eis", price: "2,00", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
    ],
    extras: "Fresh fruits €0,50 | Toppings €0,50 | Sauces €0,50 | Cream €1,00"
  };

  const milkshakes = {
    title: "Milchshakes",
    items: [
      { name: "Milk Schake", description: "Fresh milk, ice cream varieties of your choice", price: "5,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Vanille", description: "Fresh milk, vanilla ice cream, cream, vanilla sauce, croquant streusel", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Schoko", description: "Fresh milk, chocolate ice cream, cream, chocolate sauce, chocolate streusel", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Erdbeer", description: "Fresh milk, strawberry ice cream, cream, fresh strawberry sauce", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Caffé Crema", description: "Fresh milk, mocha ice cream, coffee sauce, cream, cocoa powder", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Karamell", description: "Fresh milk, caramel ice cream, cream, almond croquant, caramel sauce", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "After Eight", description: "Fresh milk, mint and chocolate ice cream, cream, chocolate and mint sauce", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Tropical", description: "Fresh milk, mango and passion fruit ice cream, cream, tropical sauce", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Nutella", description: "Fresh milk, Nutella ice cream, cream, Nutella, roasted hazelnuts", price: "6,00", image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600" },
    ]
  };

  const eisbecher = {
    title: "Ice Cream Cups (Eisbecher)",
    items: [
      { name: "Nuss Becher", description: "1x Vanilla, 1x Chocolate, 1x Hazelnut, hazelnut splitter, hazelnut sauce, cream", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Frucht Becher", description: "1x Vanilla, 2x Fruit ice cream, fresh fruits, fruit sauces, cream, amarena", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Erdbeer Becher", description: "1x Vanilla, 2x Strawberry, fresh strawberries, strawberry sauce, cream", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Cremino", description: "1x Vanilla, 1x Chocolate, 1x Hazelnut, nuts, cream, Nutella sauce", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Bueno", description: "1x Vanilla, 1x Chocolate, 1x Bueno, Nutella sauce, chocolate shavings, cream, Bueno, chocolate bonbons, children's chocolate", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Oreo", description: "1x Vanilla, 1x Chocolate, 1x Oreo, chocolate sauce, Oreo shavings, Oreo cookies", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Krokant Becher", description: "1x Vanilla, 1x Chocolate, 1x Hazelnut, caramel sauce, croquant splitter, cream", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Smarties", description: "2x Chewing gum ice cream, strawberry sauce, smarties, cream", price: "6,00", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Haribo", description: "1x Vanilla, 1x Strawberry, strawberry sauce, Haribo fruit gummies, cream", price: "6,00", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Schoko", description: "1x Chocolate, 1x Vanilla, chocolate sauce, cream, chocolate shavings", price: "6,00", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Amarena", description: "1x Vanilla, 1x Amarena, amarena sauce, amarena cherries, cream", price: "6,00", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Spaghetti", description: "2x Vanilla, strawberry sauce, white chocolate shavings", price: "6,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Spaghetti Carbonara", description: "1x Vanilla, 1x Hazelnut, hazelnut splitter, chocolate sauce, EIERLIKÖR", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Eiskaffee", description: "1x Vanilla, 1x Espresso, cream, coffee sauce", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
      { name: "Eisschokolade", description: "1x Vanilla, 1x Chocolate, cocoa milk, cream, chocolate sauce", price: "7,90", image: "https://images.pexels.com/photos/1126360/pexels-photo-1126360.jpeg?auto=compress&cs=tinysrgb&w=600" },
    ]
  };

  const testimonials = [
    {
      name: "Maria Rossi",
      text: "The gelato here is absolutely divine! It tastes just like I remember from Italy. The quality and authenticity are unmatched. I visit every week!",
      rating: 5
    },
    {
      name: "Carlo Hoffmann",
      text: "Finally, genuine Italian ice cream in Bad Urach! The family recipes shine through every spoonful. The staff is so friendly and passionate about their craft.",
      rating: 5
    },
    {
      name: "Anna Schmidt",
      text: "This is my happy place! The gelato flavors are incredible, and the cornetti are fresh and delicious. Worth every euro. Highly recommended!",
      rating: 5
    },
    {
      name: "Giuseppe Bianchi",
      text: "As an Italian, I can confirm this is authentic gelato done right. The owners clearly care about tradition and quality. Bellissimo!",
      rating: 5
    },
    {
      name: "Elena Weber",
      text: "Best ice cream in the region. The flavors are so creamy and natural. I've tried many gelaterias, and this one stands out. Pure passion in every scoop!",
      rating: 5
    }
  ];

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-green-100 via-white to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-amber-900 mb-4">Our Menu</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-amber-800">All items available to-go</p>
        </div>

        <div className="space-y-16">
          <MenuSection section={breakfast} />
          <MenuSection section={warmDrinks} />
          <MenuSection section={aperitifs} />
          <MenuSection section={specialties} />
          <MenuSection section={frozenYoghurt} />
          <MenuSection section={iceCream} />
          <MenuSection section={milkshakes} />
          <MenuSection section={eisbecher} />
        </div>

        <Testimonials testimonials={testimonials} />
      </div>
    </section>
  );
}

function MenuSection({ section }: { section: any }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-amber-100">
      <h3 className="text-3xl font-bold text-amber-900 mb-2">{section.title}</h3>
      {section.subtitle && (
        <p className="text-sm text-amber-700 mb-6 italic">{section.subtitle}</p>
      )}
      <div className="grid md:grid-cols-2 gap-8">
        {section.items.map((item: any, index: number) => (
          <div key={index} className="bg-amber-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow border border-amber-100">
            <div
              className="w-full h-48 bg-cover bg-center"
              style={{ backgroundImage: `url("${item.image}")` }}
            ></div>
            <div className="p-6">
              <div className="flex justify-between items-start gap-2 mb-2">
                <h4 className="text-lg font-semibold text-amber-900 flex-1">{item.name}</h4>
                <span className="text-xl font-bold text-amber-600 whitespace-nowrap">€ {item.price}</span>
              </div>
              {item.description && (
                <p className="text-amber-700 text-sm leading-relaxed mb-3">{item.description}</p>
              )}
              {item.extras && (
                <p className="text-amber-600 text-xs italic">{item.extras}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials({ testimonials }: { testimonials: any[] }) {
  return (
    <div className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-amber-900 mb-4">Client Experiences</h2>
        <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border-l-4 border-amber-600 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex mb-3">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
              ))}
            </div>
            <p className="text-amber-700 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
            <p className="text-amber-900 font-semibold">— {testimonial.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
