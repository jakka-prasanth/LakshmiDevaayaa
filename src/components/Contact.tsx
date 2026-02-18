import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    event_type: 'wedding',
    event_date: '',
    guest_count: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = 'Valid email is required';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    }

    if (!formData.event_date) {
      errors.event_date = 'Event date is required';
    } else {
      const eventDate = new Date(formData.event_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (eventDate < today) {
        errors.event_date = 'Event date must be in the future';
      }
    }

    const guestCount = parseInt(formData.guest_count);
    if (!formData.guest_count || guestCount < 1 || guestCount > 5000) {
      errors.guest_count = 'Guest count must be between 1 and 5000';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase.from('bookings').insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          event_type: formData.event_type,
          event_date: formData.event_date,
          guest_count: parseInt(formData.guest_count),
          message: formData.message.trim()
        }
      ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        event_type: 'wedding',
        event_date: '',
        guest_count: '',
        message: ''
      });
      setFormErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Rock Hills Colony, Sai Nagar', 'Chanakyapuri, Hyderabad', 'Telangana 500068']
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 9652778875', '+91 9866708875']
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@lakshmi-devaayaa.com', 'bookings@lakshmi-devaayaa.com']
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Sunday', '9:00 AM - 10:00 PM']
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In <span className="text-amber-600">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to plan your event? Contact us today for a free consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
                  >
                    <Icon className="text-amber-600 mb-4" size={32} />
                    <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-gray-600 text-sm">{detail}</p>
                    ))}
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                {[
                  'Over 10 years of catering excellence',
                  'Professional and experienced team',
                  'Customizable menu options',
                  'Competitive pricing with no hidden costs',
                  'Complete event management solutions',
                  'Guaranteed customer satisfaction'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-amber-600 mr-2">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Book Your Event</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({...formData, name: e.target.value});
                    if (formErrors.name) setFormErrors({...formErrors, name: ''});
                  }}
                  className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none transition-all ${
                    formErrors.name
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-gray-300 focus:border-amber-500 focus:ring-amber-200'
                  }`}
                  placeholder="Enter your name"
                />
                {formErrors.name && <p className="text-red-600 text-sm mt-1">{formErrors.name}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({...formData, email: e.target.value});
                      if (formErrors.email) setFormErrors({...formErrors, email: ''});
                    }}
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none transition-all ${
                      formErrors.email
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 focus:border-amber-500 focus:ring-amber-200'
                    }`}
                    placeholder="your@email.com"
                  />
                  {formErrors.email && <p className="text-red-600 text-sm mt-1">{formErrors.email}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({...formData, phone: e.target.value});
                      if (formErrors.phone) setFormErrors({...formErrors, phone: ''});
                    }}
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none transition-all ${
                      formErrors.phone
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 focus:border-amber-500 focus:ring-amber-200'
                    }`}
                    placeholder="+91 XXXXX XXXXX"
                  />
                  {formErrors.phone && <p className="text-red-600 text-sm mt-1">{formErrors.phone}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Event Type *</label>
                  <select
                    required
                    value={formData.event_type}
                    onChange={(e) => setFormData({...formData, event_type: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  >
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="birthday">Birthday Party</option>
                    <option value="engagement">Engagement</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Event Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.event_date}
                    onChange={(e) => {
                      setFormData({...formData, event_date: e.target.value});
                      if (formErrors.event_date) setFormErrors({...formErrors, event_date: ''});
                    }}
                    className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none transition-all ${
                      formErrors.event_date
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 focus:border-amber-500 focus:ring-amber-200'
                    }`}
                  />
                  {formErrors.event_date && <p className="text-red-600 text-sm mt-1">{formErrors.event_date}</p>}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Guest Count *</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="5000"
                  value={formData.guest_count}
                  onChange={(e) => {
                    setFormData({...formData, guest_count: e.target.value});
                    if (formErrors.guest_count) setFormErrors({...formErrors, guest_count: ''});
                  }}
                  className={`w-full px-4 py-3 rounded-lg border focus:ring-2 outline-none transition-all ${
                    formErrors.guest_count
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-gray-300 focus:border-amber-500 focus:ring-amber-200'
                  }`}
                  placeholder="Number of guests"
                />
                {formErrors.guest_count && <p className="text-red-600 text-sm mt-1">{formErrors.guest_count}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Additional Details</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all resize-none"
                  placeholder="Tell us about your event requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-600 text-white py-4 rounded-lg hover:bg-amber-700 transition-colors font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : (
                  <>
                    <Send size={20} />
                    Send Inquiry
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="bg-green-50 text-green-800 p-4 rounded-lg text-center">
                  Thank you! Your inquiry has been submitted successfully. We'll contact you soon.
                </div>
              )}

              {submitStatus === 'error' && !Object.keys(formErrors).length && (
                <div className="bg-red-50 text-red-800 p-4 rounded-lg text-center">
                  Sorry, there was an error submitting your inquiry. Please try again or contact us directly.
                </div>
              )}

              {Object.keys(formErrors).length > 0 && (
                <div className="bg-red-50 text-red-800 p-4 rounded-lg text-center">
                  Please fix the errors above before submitting.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
