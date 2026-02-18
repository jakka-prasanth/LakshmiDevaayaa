import { UtensilsCrossed, Camera, Lightbulb, Music, Flower2, Sparkles } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: UtensilsCrossed,
      title: 'Catering Services',
      description: 'Delicious vegetarian and non-vegetarian menus crafted with premium ingredients. From traditional delicacies to international cuisines, we cater to all taste preferences.',
      image: 'https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Camera,
      title: 'Photography & Videography',
      description: 'Professional documentation of your special moments with high-quality equipment and experienced photographers. We capture every emotion and detail beautifully.',
      image: 'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Lightbulb,
      title: 'Lighting & Sound',
      description: 'State-of-the-art audio-visual systems that create the perfect ambiance. Our expert technicians ensure flawless execution for your event.',
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Music,
      title: 'LED Screens & DJ Services',
      description: 'High-definition LED displays and professional DJ services to keep your guests entertained. We bring energy and excitement to every celebration.',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Flower2,
      title: 'Wedding Decorations',
      description: 'Elegant and customized wedding décor including stage setups, floral arrangements, and thematic designs that reflect your unique style and vision.',
      image: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Sparkles,
      title: 'Mehendi Decorations',
      description: 'Vibrant and theme-based Mehendi decoration services featuring beautiful floral backdrops, seating arrangements, and traditional elements.',
      image: 'https://images.pexels.com/photos/3952038/pexels-photo-3952038.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-amber-600">Services</span>
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive event solutions tailored to make your celebration extraordinary
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 bg-amber-600 p-3 rounded-full">
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
