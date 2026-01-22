import { Link } from 'react-router-dom';
import { Bug, AlertCircle, CheckCircle, Shield, ArrowRight } from 'lucide-react';

export function ServicesPage() {
  const services = [
    {
      title: 'Ant Control',
      icon: <Bug className="h-12 w-12 text-emerald-600" />,
      description: 'Complete ant colony elimination with targeted treatments that prevent future invasions.',
      signs: [
        'Trails of ants in kitchen or bathroom',
        'Small piles of dirt near walls or foundations',
        'Swarms of winged ants (carpenter ants)',
        'Rustling sounds in walls',
      ],
      treatment: [
        'Thorough inspection to identify ant species and entry points',
        'Targeted bait applications to eliminate entire colonies',
        'Perimeter treatments to create protective barriers',
        'Follow-up visits to ensure complete elimination',
      ],
      prevention: [
        'Seal cracks and crevices around your home',
        'Keep kitchen counters clean and food sealed',
        'Fix water leaks that attract moisture-seeking ants',
        'Trim vegetation away from your home\'s foundation',
      ],
    },
    {
      title: 'Cockroach Control',
      icon: <Bug className="h-12 w-12 text-emerald-600" />,
      description: 'Fast-acting solutions for immediate relief with long-term protection against reinfestation.',
      signs: [
        'Seeing roaches during daytime hours',
        'Musty odor in infested areas',
        'Dark droppings resembling coffee grounds',
        'Egg cases in hidden areas',
      ],
      treatment: [
        'Comprehensive inspection of all potential harborage areas',
        'Application of professional-grade gel baits',
        'Residual treatments in cracks and crevices',
        'Monitoring stations to track activity',
      ],
      prevention: [
        'Eliminate food and water sources',
        'Seal entry points and repair screens',
        'Reduce clutter where roaches can hide',
        'Regular cleaning and sanitation',
      ],
    },
    {
      title: 'Rodent Control (Mice & Rats)',
      icon: <Bug className="h-12 w-12 text-emerald-600" />,
      description: 'Humane removal of mice and rats with comprehensive exclusion methods to prevent re-entry.',
      signs: [
        'Droppings near food sources or in cabinets',
        'Gnaw marks on wires, wood, or plastic',
        'Scratching or scurrying sounds in walls',
        'Nests made from shredded materials',
      ],
      treatment: [
        'Complete property inspection to identify entry points',
        'Strategic trap placement in high-activity areas',
        'Exclusion work to seal entry points (gaps, holes, cracks)',
        'Sanitation recommendations to eliminate attractants',
      ],
      prevention: [
        'Store food in rodent-proof containers',
        'Seal holes larger than 1/4 inch',
        'Keep vegetation trimmed away from buildings',
        'Remove outdoor food sources and clutter',
      ],
    },
    {
      title: 'Spider Control',
      icon: <Bug className="h-12 w-12 text-emerald-600" />,
      description: 'Safe indoor and outdoor treatments to eliminate spiders and remove their webs.',
      signs: [
        'Visible spider webs in corners and ceilings',
        'Live spiders in bathrooms or basements',
        'Egg sacs attached to surfaces',
        'Presence of prey insects (flies, mosquitoes)',
      ],
      treatment: [
        'Interior treatment of baseboards and hiding spots',
        'Exterior perimeter treatments around windows and doors',
        'Web removal and habitat disruption',
        'Treatment of outdoor lighting that attracts prey',
      ],
      prevention: [
        'Reduce outdoor lighting or use yellow bulbs',
        'Remove clutter in basements and garages',
        'Seal cracks and install door sweeps',
        'Regularly vacuum webs and egg sacs',
      ],
    },
    {
      title: 'Termite Control',
      icon: <Bug className="h-12 w-12 text-emerald-600" />,
      description: 'Advanced detection, treatment, and monitoring systems to protect your home investment.',
      signs: [
        'Mud tubes on exterior walls or foundation',
        'Hollow-sounding wood when tapped',
        'Discarded wings near windows or doors',
        'Buckling paint or tiny holes in wood',
      ],
      treatment: [
        'Professional termite inspection using advanced technology',
        'Liquid barrier treatments around foundation',
        'Installation of termite bait monitoring stations',
        'Annual inspections to ensure ongoing protection',
      ],
      prevention: [
        'Fix water leaks and drainage problems',
        'Remove wood-to-soil contact around home',
        'Store firewood away from the house',
        'Maintain proper ventilation in crawl spaces',
      ],
    },
    {
      title: 'Mosquito Control',
      icon: <Bug className="h-12 w-12 text-emerald-600" />,
      description: 'Outdoor treatments that allow your family to enjoy your yard safely and comfortably.',
      signs: [
        'Swarms of mosquitoes at dusk',
        'Standing water in yard',
        'Inability to enjoy outdoor spaces',
        'Multiple mosquito bites',
      ],
      treatment: [
        'Inspection to identify breeding sites',
        'Larvicide treatment for standing water',
        'Barrier spray application on vegetation',
        'Pre-event treatments for special occasions',
      ],
      prevention: [
        'Eliminate standing water in gutters and containers',
        'Keep grass and shrubs trimmed',
        'Install or repair window screens',
        'Use fans on patios and decks',
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-blue-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl mb-6">Our Pest Control Services</h1>
            <p className="text-xl text-emerald-50">
              Professional, science-based solutions for every pest problem. Same-day service available.
            </p>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  {service.icon}
                  <h2 className="text-3xl lg:text-4xl">{service.title}</h2>
                </div>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  {service.description}
                </p>

                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Signs of Infestation */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <AlertCircle className="h-6 w-6 text-red-600" />
                      <h3 className="text-xl font-semibold">Signs of Infestation</h3>
                    </div>
                    <ul className="space-y-2">
                      {service.signs.map((sign, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700">
                          <span className="text-red-600 mt-1">•</span>
                          <span>{sign}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Treatment Process */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Shield className="h-6 w-6 text-emerald-600" />
                      <h3 className="text-xl font-semibold">Our Treatment Process</h3>
                    </div>
                    <ul className="space-y-2">
                      {service.treatment.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700">
                          <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prevention Tips */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle className="h-6 w-6 text-blue-600" />
                      <h3 className="text-xl font-semibold">Prevention Tips</h3>
                    </div>
                    <ul className="space-y-2">
                      {service.prevention.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700">
                          <span className="text-blue-600 mt-1">✓</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-300">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-emerald-600">
                      <CheckCircle className="h-5 w-5" />
                      <span className="font-semibold">Safe for families and pets</span>
                    </div>
                    <Link
                      to="/contact"
                      className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center gap-2"
                    >
                      Schedule Service
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl text-center mb-12">Additional Services Available</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3">Bed Bug Treatment</h3>
              <p className="text-gray-600 mb-4">
                Heat treatments and chemical applications to eliminate bed bugs from your home.
              </p>
              <Link to="/contact" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                Learn More →
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3">Wasp & Bee Removal</h3>
              <p className="text-gray-600 mb-4">
                Safe removal of nests and hives by trained professionals with protective equipment.
              </p>
              <Link to="/contact" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                Learn More →
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3">Flea & Tick Control</h3>
              <p className="text-gray-600 mb-4">
                Indoor and outdoor treatments to protect your pets and family from these parasites.
              </p>
              <Link to="/contact" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl text-center mb-12">Why Choose SafeGuard Services</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Licensed Professionals</h3>
                <p className="text-gray-600">
                  All technicians are state-licensed and undergo regular training
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">EPA-Approved Products</h3>
                <p className="text-gray-600">
                  We use only environmentally responsible treatments
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Guaranteed Results</h3>
                <p className="text-gray-600">
                  Free re-treatment if pests return between scheduled visits
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Same-Day Service</h3>
                <p className="text-gray-600">
                  Emergency services available for urgent pest problems
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">Ready to Protect Your Home?</h2>
          <p className="text-xl mb-8 text-emerald-50">
            Contact us today for a free inspection and customized treatment plan
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:5551234567"
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Call (555) 123-4567
            </a>
            <Link
              to="/contact"
              className="bg-emerald-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-900 transition-colors border-2 border-white"
            >
              Request Free Inspection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
