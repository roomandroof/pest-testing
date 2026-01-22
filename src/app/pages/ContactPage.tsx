import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-blue-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl mb-6">Contact Us</h1>
            <p className="text-xl text-emerald-50">
              Get in touch for same-day service or schedule a free inspection. We're here to help!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl mb-6">Get In Touch</h2>
              <p className="text-lg text-gray-700 mb-8">
                Have questions or need immediate assistance? Our friendly team is standing by to help. Call us now for same-day service or fill out the form to schedule a free inspection.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <a href="tel:5551234567" className="text-emerald-600 hover:text-emerald-700 text-lg">
                      (555) 123-4567
                    </a>
                    <p className="text-sm text-gray-600 mt-1">Available for emergency calls 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a href="mailto:info@safeguardpest.com" className="text-emerald-600 hover:text-emerald-700">
                      info@safeguardpest.com
                    </a>
                    <p className="text-sm text-gray-600 mt-1">We respond within 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office Address</h3>
                    <p className="text-gray-700">
                      123 Main Street<br />
                      Anytown, USA 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Service Hours</h3>
                    <p className="text-gray-700">
                      Monday - Friday: 7:00 AM - 7:00 PM<br />
                      Saturday: 8:00 AM - 5:00 PM<br />
                      Sunday: Emergency Service Only<br />
                      <span className="text-emerald-600 font-semibold mt-2 block">
                        24/7 Emergency Service Available
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-emerald-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2 text-emerald-900">Same-Day Service Available</h3>
                <p className="text-gray-700">
                  Need immediate help? Call us before 2 PM for same-day service. Our technicians are ready to respond to your pest emergency quickly and effectively.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <h2 className="text-3xl mb-6">Request a Free Inspection</h2>
              
              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center">
                  <CheckCircle className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-emerald-900 mb-2">Thank You!</h3>
                  <p className="text-gray-700">
                    Your request has been received. A member of our team will contact you within 2 hours to schedule your free inspection.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                      Service Needed *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                    >
                      <option value="">Select a service...</option>
                      <option value="ant">Ant Control</option>
                      <option value="cockroach">Cockroach Control</option>
                      <option value="rodent">Rodent Control</option>
                      <option value="spider">Spider Control</option>
                      <option value="termite">Termite Control</option>
                      <option value="mosquito">Mosquito Control</option>
                      <option value="general">General Inspection</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                      placeholder="Tell us about your pest problem or any questions you have..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="h-5 w-5" />
                    Request Free Inspection
                  </button>

                  <p className="text-sm text-gray-600 text-center">
                    By submitting this form, you agree to be contacted by SafeGuard Pest Control regarding your service request.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-6">Areas We Serve</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Providing professional pest control services to communities across the United States
          </p>
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold">Northeast Region</p>
              <p className="text-sm text-gray-600">NY, PA, NJ, MA, CT</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold">Southeast Region</p>
              <p className="text-sm text-gray-600">FL, GA, NC, SC, VA</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold">Midwest Region</p>
              <p className="text-sm text-gray-600">IL, OH, MI, IN, WI</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold">Southwest Region</p>
              <p className="text-sm text-gray-600">TX, AZ, NM, OK, AR</p>
            </div>
          </div>
          <p className="text-center text-sm text-gray-600 mt-6">
            Don't see your state listed? Call us to check if we service your area.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">How quickly can you respond?</h3>
              <p className="text-gray-700">
                We offer same-day service for most pest problems when you call before 2 PM. Emergency services are available 24/7 for urgent situations.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Are your treatments safe for children and pets?</h3>
              <p className="text-gray-700">
                Yes, we use only EPA-approved products and follow strict safety protocols. Our technicians will provide specific instructions for any necessary precautions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Do you offer free inspections?</h3>
              <p className="text-gray-700">
                Absolutely! We provide complimentary inspections to assess your pest problem and create a customized treatment plan with no obligation.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">What if pests return after treatment?</h3>
              <p className="text-gray-700">
                All our services come with a satisfaction guarantee. If pests return between scheduled treatments, we'll come back at no additional charge.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
