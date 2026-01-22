import { Shield, Award, Users, Target, CheckCircle, Heart } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function AboutPage() {
  const values = [
    {
      icon: <Shield className="h-10 w-10 text-emerald-600" />,
      title: 'Safety First',
      description: 'We prioritize the safety of your family, pets, and the environment in every treatment we provide.',
    },
    {
      icon: <Award className="h-10 w-10 text-emerald-600" />,
      title: 'Excellence',
      description: 'Our commitment to quality service and proven results sets us apart in the industry.',
    },
    {
      icon: <Heart className="h-10 w-10 text-emerald-600" />,
      title: 'Customer Care',
      description: 'Your satisfaction is our priority. We listen, respond quickly, and deliver on our promises.',
    },
    {
      icon: <Target className="h-10 w-10 text-emerald-600" />,
      title: 'Precision',
      description: 'Science-backed methods and targeted treatments ensure effective, long-lasting results.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-blue-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl mb-6">About SafeGuard Pest Control</h1>
            <p className="text-xl text-emerald-50">
              Protecting American homes and businesses with professional, science-based pest control since 2005
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                At SafeGuard Pest Control, our mission is to protect what matters most to you—your home, your family, and your peace of mind. We believe everyone deserves to live in a safe, pest-free environment without compromising on safety or effectiveness.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Since our founding in 2005, we've built our reputation on three core principles: scientific precision, exceptional customer service, and unwavering commitment to safety. Every member of our team shares these values and brings them to every job we perform.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We're not just a pest control company—we're your neighbors, dedicated to making our communities healthier and more comfortable places to live.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1602449204748-331279a2ed37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwcHJvdGVjdGlvbiUyMHNhZmV0eXxlbnwxfHx8fDE3Njg5NDA5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional Pest Control Service"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl text-center mb-12">Years of Experience You Can Trust</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-emerald-600 mb-2">18+</div>
              <p className="text-gray-700">Years Serving Communities</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-emerald-600 mb-2">50,000+</div>
              <p className="text-gray-700">Homes & Businesses Protected</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-emerald-600 mb-2">98%</div>
              <p className="text-gray-700">Customer Satisfaction Rate</p>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 text-center leading-relaxed">
              With nearly two decades of experience, our team has seen it all. We've developed proven protocols for every common pest problem in North America, and we stay current with the latest industry innovations through continuous training and certification programs.
            </p>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761453569078-affe0bcafeb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWVyaWNhbiUyMGZhbWlseSUyMGhvbWUlMjBleHRlcmlvcnxlbnwxfHx8fDE3Njg5NDA5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our Professional Team"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl mb-6">Trained & Certified Technicians</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Every SafeGuard technician is a licensed professional who has completed extensive training in pest identification, biology, treatment methods, and safety protocols. We don't just hire anyone—we invest in people who share our commitment to excellence.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-gray-900">State-Licensed Professionals</span>
                    <p className="text-gray-600">All technicians hold current state licenses and certifications</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-gray-900">Ongoing Training</span>
                    <p className="text-gray-600">Regular education on new techniques and safety standards</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-gray-900">Background Checked</span>
                    <p className="text-gray-600">Thorough screening for your security and peace of mind</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-gray-900">Customer Service Training</span>
                    <p className="text-gray-600">Professional, courteous service on every visit</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl text-center mb-4">Our Core Values</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            These principles guide every decision we make and every service we provide
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="h-16 w-16 text-emerald-600 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl mb-6">Committed to Our Community</h2>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            SafeGuard is proud to be a USA-based, locally operated company. We're not a faceless corporation—we're members of the communities we serve. When you choose SafeGuard, you're supporting local jobs and working with people who truly care about your neighborhood.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We believe in giving back through community sponsorships, educational programs about pest prevention, and partnerships with local charities. Your trust allows us to make a positive impact beyond pest control.
          </p>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">Our Commitment to You</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-3">Safety Guarantee</h3>
              <p className="text-emerald-50">
                We use only EPA-approved products and follow strict safety protocols to protect your family and pets.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Satisfaction Promise</h3>
              <p className="text-emerald-50">
                If pests return between treatments, we'll come back at no additional charge. Your satisfaction is guaranteed.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Transparent Pricing</h3>
              <p className="text-emerald-50">
                No hidden fees, no surprises. We provide detailed quotes and explain all costs upfront.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
