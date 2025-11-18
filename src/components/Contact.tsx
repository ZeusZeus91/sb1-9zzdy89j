import { MapPin, Clock, Mail, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-amber-900 mb-4">Visit Us</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-amber-800">Find us in the heart of Bad Urach</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 p-3 bg-amber-100 rounded-lg">
                <MapPin className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Address</h3>
                <p className="text-amber-700 leading-relaxed">
                  Eiscaffe Gelati 1963<br />
                  Marktplatz 12<br />
                  Bad Urach, Germany
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 p-3 bg-amber-100 rounded-lg">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Opening Hours</h3>
                <p className="text-amber-700 leading-relaxed">
                  Monday - Sunday<br />
                  8:00 AM - 9:00 PM<br />
                  <span className="text-sm italic">Open daily for your enjoyment</span>
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 p-3 bg-amber-100 rounded-lg">
                <Instagram className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Follow Us</h3>
                <a
                  href="https://instagram.com/gelati_badurach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 hover:text-amber-700 transition-colors font-semibold inline-flex items-center space-x-2"
                >
                  <span>@gelati_badurach</span>
                  <Instagram className="w-4 h-4" />
                </a>
                <p className="text-amber-600 text-sm mt-2">Follow for daily updates and special treats!</p>
              </div>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border border-amber-100">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Why Visit Us?</h3>
              <ul className="space-y-2 text-amber-700">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Traditional Italian recipes since 1963
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Fresh handmade ice cream daily
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Authentic Italian coffee & cornetti
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Family-friendly atmosphere
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  All items available to-go
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl overflow-hidden border border-amber-100">
            <div
              className="w-full h-80 bg-cover bg-center"
              style={{
                backgroundImage: 'url("https://images.pexels.com/photos/281229/pexels-photo-281229.jpeg?auto=compress&cs=tinysrgb&w=600")'
              }}
            ></div>
            <div className="p-8">
              <div className="mb-6">
                <p className="text-amber-900 font-semibold text-lg mb-2">Located in Bad Urach</p>
                <p className="text-amber-700">Marktplatz 12</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Marktplatz+12+Bad+Urach+Germany"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 bg-amber-600 text-white text-center rounded-lg font-semibold hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
