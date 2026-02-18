import { Award, Users, Clock, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Award, value: '500+', label: 'Events Catered' },
    { icon: Users, value: '50K+', label: 'Happy Guests' },
    { icon: Clock, value: '10+', label: 'Years Experience' },
    { icon: Heart, value: '100%', label: 'Satisfaction' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-amber-600">Lakshmi Devaayaa</span>
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Our team preparing food"
              className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold">10+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">
              Crafting Memorable Culinary Experiences
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Lakshmi Devaayaa Caterers & Events has been serving Hyderabad with exceptional catering services and event management solutions for over a decade. We specialize in creating unforgettable experiences through exquisite cuisine, elegant presentations, and meticulous attention to detail.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our passionate team of culinary experts and event professionals work tirelessly to transform your vision into reality. From intimate gatherings to grand celebrations, we bring creativity, quality, and professionalism to every event we cater.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We take pride in using only the freshest ingredients, offering diverse menu options including authentic vegetarian and non-vegetarian cuisines, and delivering seamless service that exceeds expectations. Your satisfaction is our greatest achievement.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl hover:shadow-lg transition-shadow"
              >
                <Icon className="mx-auto mb-4 text-amber-600" size={40} strokeWidth={1.5} />
                <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
