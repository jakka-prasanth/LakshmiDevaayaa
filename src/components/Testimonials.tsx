import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Priya & Rajesh Kumar',
      event: 'Wedding Reception',
      rating: 5,
      text: 'Lakshmi Devaayaa made our wedding day absolutely perfect! The food was exceptional, the decorations were stunning, and their team was incredibly professional. Our guests are still raving about the experience.',
      image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Anita Reddy',
      event: 'Corporate Event',
      rating: 5,
      text: 'We hired them for our company annual celebration and they exceeded all expectations. The catering was superb, the presentation was elegant, and everything ran smoothly. Highly recommended!',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Vikram Sharma',
      event: 'Birthday Celebration',
      rating: 5,
      text: 'The attention to detail and quality of service was outstanding. From the initial consultation to the event day, the team was responsive and accommodating. The food quality was exceptional!',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Meera & Aditya Patel',
      event: 'Engagement Ceremony',
      rating: 5,
      text: 'Our engagement ceremony was magical thanks to Lakshmi Devaayaa. The decorations were beautiful, the food was delicious, and their coordination was flawless. Thank you for making our day special!',
      image: 'https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client <span className="text-amber-600">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear what our satisfied clients have to say about their experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 text-amber-200" size={48} />

              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                  <p className="text-amber-600 text-sm font-medium">{testimonial.event}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-amber-500" size={20} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
