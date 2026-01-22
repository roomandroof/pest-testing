import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Award, Clock, Users, Microscope, Bug, Home, Leaf, Star, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function HomePage() {
  const services = [
    {
      title: 'Ant Control',
      icon: <Bug className="h-8 w-8" />,
      description: 'Complete ant colony elimination with targeted treatments that prevent future invasions.',
      problems: 'Contaminated food, structural damage, painful bites',
      approach: 'Identify species, locate colony, apply targeted baits and barriers',
    },
    {
      title: 'Cockroach Control',
      icon: <Bug className="h-8 w-8" />,
      description: 'Fast-acting solutions for immediate relief with long-term protection against reinfestation.',
      problems: 'Health risks, allergens, food contamination, property damage',
      approach: 'Integrated pest management with gel baits and residual treatments',
    },
    {
      title: 'Rodent Control',
      icon: <Bug className="h-8 w-8" />,
      description: 'Humane removal of mice and rats with comprehensive exclusion methods.',
      problems: 'Disease transmission, property damage, electrical fire hazards',
      approach: 'Trapping, exclusion sealing, and sanitation recommendations',
    },
    {
      title: 'Spider Control',
      icon: <Bug className="h-8 w-8" />,
      description: 'Safe indoor and outdoor treatments to eliminate spiders and their webs.',
      problems: 'Venomous bites, unsightly webs, insect prey attraction',
      approach: 'Perimeter treatments, web removal, habitat modification',
    },
    {
      title: 'Termite Control',
      icon: <Bug className="h-8 w-8" />,
      description: 'Advanced detection, treatment, and monitoring systems to protect your investment.',
      problems: 'Severe structural damage, costly repairs, decreased property value',
      approach: 'Inspection, liquid barriers, bait stations, annual monitoring',
    },
    {
      title: 'Mosquito Control',
      icon: <Bug className="h-8 w-8" />,
      description: 'Outdoor treatments that let your family enjoy your yard safely.',
      problems: 'Disease transmission, painful bites, outdoor activity disruption',
      approach: 'Larvicide applications, adult mosquito fogging, breeding site elimination',
    },
  ];

  const whyChooseUs = [
    {
      title: 'Pest Control with Scientific Precision',
      icon: <Microscope className="h-12 w-12 text-emerald-600" />,
      description: 'We use proven, science-backed methods and EPA-approved products. Every treatment is targeted and documented, ensuring effectiveness while prioritizing safety for your family and pets.',
    },
    {
      title: 'Experts at Evicting Your Tiny Tenants',
      icon: <Award className="h-12 w-12 text-emerald-600" />,
      description: 'Our licensed technicians bring years of experience and ongoing training. We conduct thorough inspections, identify root causes, and provide guaranteed results backed by our satisfaction promise.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'Austin, TX',
      text: 'SafeGuard eliminated our ant problem within 24 hours. Professional, courteous, and incredibly effective. Haven\'t seen a single ant in three months!',
      rating: 5,
    },
    {
      name: 'Michael Rodriguez',
      location: 'Phoenix, AZ',
      text: 'Finally found a pest control company we can trust. Same-day service, fair pricing, and they actually explain what they\'re doing. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Emily Chen',
      location: 'Seattle, WA',
      text: 'The termite inspection was thorough and the treatment plan gave us peace of mind. The technician was knowledgeable and patient with all our questions.',
      rating: 5,
    },
    {
      name: 'David Thompson',
      location: 'Miami, FL',
      text: 'Outstanding mosquito control service. We can finally enjoy our backyard again! The team is reliable and the results speak for themselves.',
      rating: 5,
    },
  ];

  const protectionPlans = [
    {
      title: 'Home Protection',
      icon: <Home className="h-10 w-10" />,
      description: 'Year-round interior and exterior defense against common household pests.',
      features: [
        'Quarterly treatments',
        'Interior & exterior protection',
        'Free re-treatments if needed',
        'Priority scheduling',
      ],
      highlight: 'Most Popular',
    },
    {
      title: 'Yard Enjoyment',
      icon: <Leaf className="h-10 w-10" />,
      description: 'Mosquitoes, ticks, and outdoor pest control for comfortable outdoor living.',
      features: [
        'Monthly mosquito treatments',
        'Tick control included',
        'Pre-event treatments available',
        'Safe for pets & children',
      ],
    },
    {
      title: 'Termite Defense',
      icon: <Shield className="h-10 w-10" />,
      description: 'Comprehensive monitoring, prevention, and protection against termite damage.',
      features: [
        'Annual inspections',
        'Bait station monitoring',
        'Damage repair warranty',
        '$1M damage guarantee',
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 to-blue-700 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl mb-6">
                Reliable, Science-Backed Pest Control That Protects Your Home & Family
              </h1>
              <p className="text-xl mb-8 text-emerald-50">
                Safe, licensed, same-day pest control services across the USA. Using proven methods and trained experts to keep your home pest-free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
                >
                  Get Same-Day Service
                </Link>
                <Link
                  to="/contact"
                  className="bg-emerald-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-900 transition-colors border-2 border-white text-center"
                >
                  Free Inspection
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1648475235027-21cd0ed83671?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMG1vZGVybiUyMGhvdXNlfGVufDF8fHx8MTc2ODg2NzUyOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional Pest Control"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl text-center mb-4">
            Get <span className="text-emerald-600">SAME DAY</span> Service Treating These Pests
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Our expert technicians are ready to protect your home with safe, effective treatments
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="text-emerald-600 mb-4">{service.icon}</div>
                <h3 className="text-xl mb-3">{service.title}</h3>
                <p className="text-gray-700 mb-4">{service.description}</p>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-semibold text-gray-900">Problems: </span>
                    <span className="text-gray-600">{service.problems}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">Our Approach: </span>
                    <span className="text-gray-600">{service.approach}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-emerald-600 font-semibold">
                    ✓ Family & Pet-Safe Solutions
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl text-center mb-4">Why Homeowners Trust Us</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Professional service backed by science and years of experience
          </p>
          <div className="grid lg:grid-cols-2 gap-12">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-2xl mb-4">{item.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Signals */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Licensed & Insured</h4>
              <p className="text-sm text-gray-600">
                Fully licensed professionals with comprehensive liability coverage
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <CheckCircle className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">EPA-Approved Products</h4>
              <p className="text-sm text-gray-600">
                Only environmentally responsible and approved treatments
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Family & Pet-Safe</h4>
              <p className="text-sm text-gray-600">
                Safe solutions that protect what matters most
              </p>
            </div>
          </div>

          {/* Images */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758522965291-36664fbdac9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXN0JTIwY29udHJvbCUyMHByb2Zlc3Npb25hbCUyMHRlY2huaWNpYW58ZW58MXx8fHwxNzY4OTQwOTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Professional Pest Control Technician"
              className="rounded-lg shadow-lg w-full h-64 object-cover"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1766524789958-b0ec578d7d41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNobmljaWFuJTIwdW5pZm9ybXxlbnwxfHx8fDE3Njg5NDA5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Trusted Pest Control Service"
              className="rounded-lg shadow-lg w-full h-64 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl text-center mb-4">People Like Us. Pests Don't.</h2>
          <p className="text-center text-gray-600 mb-12">
            See what our satisfied customers have to say
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-300 pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Protection Plans Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl text-center mb-4">Protection Plans</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Save with bundled protection plans designed for long-term peace of mind
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {protectionPlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg p-8 border-2 ${
                  plan.highlight ? 'border-emerald-600' : 'border-gray-200'
                } relative`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    {plan.highlight}
                  </div>
                )}
                <div className="text-emerald-600 mb-4">{plan.icon}</div>
                <h3 className="text-2xl mb-3">{plan.title}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="block w-full text-center bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-4">
              <span className="font-semibold">Special Offer:</span> Get 20% off when you bundle two or more protection plans
            </p>
            <p className="text-sm text-gray-600">
              All plans include priority service scheduling and free re-treatments between visits
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Clock className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl mb-4">
            Need Same-Day Pest Control?
          </h2>
          <p className="text-xl mb-8 text-emerald-50">
            Our expert technicians are standing by. Call now or schedule your free inspection online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:5551234567"
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Call (555) 123-4567
              <ArrowRight className="h-5 w-5" />
            </a>
            <Link
              to="/contact"
              className="bg-emerald-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-900 transition-colors border-2 border-white inline-flex items-center justify-center gap-2"
            >
              Schedule Online
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
