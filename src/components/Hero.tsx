import { Play } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [showVideo, setShowVideo] = useState(false);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-orange-50 pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Exceptional Catering for
              <span className="text-amber-600"> Unforgettable Events</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Creating culinary masterpieces and memorable experiences for weddings, corporate events, and special celebrations across Hyderabad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={scrollToContact}
                className="bg-amber-600 text-white px-8 py-4 rounded-full hover:bg-amber-700 transition-all transform hover:scale-105 shadow-lg font-semibold text-lg"
              >
                Book Your Event
              </button>
              <button
                onClick={() => setShowVideo(true)}
                className="bg-white text-amber-600 px-8 py-4 rounded-full hover:bg-gray-50 transition-all border-2 border-amber-600 font-semibold text-lg flex items-center justify-center gap-2"
              >
                <Play size={20} fill="currentColor" />
                Watch Video
              </button>
            </div>
          </div>

          <div className="relative">
            {!showVideo ? (
              <div
                className="relative rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
                onClick={() => setShowVideo(true)}
              >
                <img
                  src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Catering display"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="bg-white/90 rounded-full p-6 group-hover:scale-110 transition-transform">
                    <Play size={48} className="text-amber-600" fill="currentColor" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
                <iframe
                  className="w-full h-full min-h-[400px]"
                  src="https://www.youtube.com/watch?v=Zfw5gTt4mWc&list=TLGGk4ztDz_vEtMxODAyMjAyNg"
                  title="Catering Services Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
