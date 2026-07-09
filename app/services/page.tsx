import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import Link from 'next/link'
import { FaUserTie, FaHeartbeat, FaLeaf, FaSpa, FaShoePrints, FaLock } from 'react-icons/fa'

const serviceDetails = [
  {
    id: 'barbing',
    title: 'Professional Barbing',
    icon: FaUserTie,
    description:
      'Experience professional haircuts and grooming services tailored to your style and preferences. Our experienced barbers are skilled in all modern cutting techniques.',
    image: '/barbing.png',
    features: ['Modern fade cuts', 'Traditional styles', 'Beard grooming', 'Hair conditioning'],
    keywords: 'Barbing, professional haircuts, men grooming, Ibadan',
  },
  {
    id: 'braiding',
    title: 'Expert Braiding',
    icon: FaHeartbeat,
    description:
      'Get stunning protective hairstyles with our expert braiding services. We specialize in various braiding techniques for all hair types.',
    image: '/braiding.png',
    features: ['Box braids', 'Cornrows', 'Goddess braids', 'Protective styles'],
    keywords: 'Braiding, protective hairstyles, box braids, braiding salon Ibadan',
  },
  {
    id: 'dreadlocks',
    title: 'Dreadlock Services',
    icon: FaLeaf,
    description:
      'Professional dreadlock creation, maintenance, and restoration. Transform your look with our expert dreadlock specialists.',
    image: '/gallery-1.png',
    features: ['Loc installation', 'Loc maintenance', 'Loc restoration', 'Retwisting'],
    keywords: 'Dreadlocks, locs, professional loc specialist, Ibadan',
  },
  {
    id: 'revamping',
    title: 'Hair Revamping',
    icon: FaSpa,
    description:
      'Give your hair a fresh start with our hair revamping treatments. We restore damaged hair to its healthy, vibrant state.',
    image: '/salon-hero.png',
    features: ['Hair repair', 'Deep conditioning', 'Hair strengthening', 'Moisture treatment'],
    keywords: 'Hair revamping, hair restoration, damaged hair treatment',
  },
  {
    id: 'pedicure',
    title: 'Pedicure Services',
    icon: FaShoePrints,
    description:
      'Pamper your feet with our complete pedicure services. Enjoy relaxation and professional foot care in our comfortable salon.',
    image: '/salon-hero.png',
    features: ['Foot massage', 'Nail care', 'Nail polish', 'Foot treatment'],
    keywords: 'Pedicure, foot care, nail care, salon services Ibadan',
  },
  {
    id: 'hair-installation',
    title: 'Hair Installation',
    icon: FaLock,
    description:
      'Quality hair extensions and installations done with precision and care. Achieve the look you desire with our professional installation services.',
    image: '/braiding.png',
    features: ['Sew-in extensions', 'Glue-in extensions', 'Hair maintenance', 'Extension removal'],
    keywords: 'Hair installation, hair extensions, weave installation Ibadan',
  },
]

export const metadata = {
  title: 'Our Services | Instyle Unisex Salon',
  description:
    'Explore all our professional salon services including barbing, braiding, dreadlocks, hair installation, pedicure, and more at Instyle Salon Ibadan.',
  keywords:
    'salon services, barbing, braiding, hair installation, professional salon Ibadan',
}

export default function Services() {
  return (
    <>
      <Header />
      <main>
        {/* Page Headers */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Services</h1>
            <p className="text-lg text-primary-foreground/90">
              Professional beauty and grooming services for everyone
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {serviceDetails.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
                  >
                    <div className="relative h-64 overflow-hidden bg-gray-200">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover hover:scale-110 transition duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <IconComponent className="text-accent text-3xl" />
                        <h3 className="text-xl font-semibold text-foreground">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-muted-foreground mb-4 text-sm">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.features.map((feature, i) => (
                          <span
                            key={i}
                            className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                      <a
                        href="https://wa.me/2348161566737?text=I%20am%20interested%20in%20your%20services"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent/80 font-semibold text-sm transition"
                      >
                        Book Service →
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Detailed Service Sections */}
        {serviceDetails.map((service, index) => (
          <section
            key={service.id}
            className={index % 2 === 0 ? 'bg-white' : 'bg-background'}
          >
            <div className="py-16 md:py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {index % 2 === 0 ? (
                    <>
                      <div className="relative h-96 md:h-full min-h-96 order-2 lg:order-1">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover rounded-lg shadow-xl"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                      <div className="order-1 lg:order-2">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                          {service.title}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6">
                          {service.description}
                        </p>
                        <h4 className="text-lg font-semibold text-foreground mb-3">
                          What We Offer:
                        </h4>
                        <ul className="space-y-2 mb-8">
                          {service.features.map((feature, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-2 text-muted-foreground"
                            >
                              <span className="w-2 h-2 bg-accent rounded-full" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <a
                          href="https://wa.me/2348161566737?text=I%20would%20like%20to%20book%20an%20appointment"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-accent text-accent-foreground px-8 py-3 rounded font-semibold hover:opacity-90 transition inline-block"
                        >
                          Book Now
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                          {service.title}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6">
                          {service.description}
                        </p>
                        <h4 className="text-lg font-semibold text-foreground mb-3">
                          What We Offer:
                        </h4>
                        <ul className="space-y-2 mb-8">
                          {service.features.map((feature, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-2 text-muted-foreground"
                            >
                              <span className="w-2 h-2 bg-accent rounded-full" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <a
                          href="https://wa.me/2348161566737?text=I%20would%20like%20to%20book%20an%20appointment"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-accent text-accent-foreground px-8 py-3 rounded font-semibold hover:opacity-90 transition inline-block"
                        >
                          Book Now
                        </a>
                      </div>
                      <div className="relative h-96 md:h-full min-h-96">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover rounded-lg shadow-xl"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Experience Excellence?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Book your service today and let our professionals take care of you
            </p>
            <a
              href="https://wa.me/2348161566737?text=Hello%20Instyle%20Salon,%20I%20would%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground px-8 py-4 rounded text-lg font-semibold hover:opacity-90 transition inline-block"
            >
              Book Appointment
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
