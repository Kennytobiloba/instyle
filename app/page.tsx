
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import {  FaHeartbeat, FaSpa, FaLeaf, FaShoePrints, FaUserTie, FaLock, FaGem } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Instyle Unisex Salon | Best Hair & Barbing Salon in Ibadan',
  description: 'Professional barbing, braiding, dreadlocks, hair installation, pedicure & revamping at Instyle Salon, Akala Express, Ibadan. Book now: 08161566737',
  keywords: 'salon ibadan, barbing salon, braiding salon, hair salon akala express, best salon ibadan',
}

const services = [
  {
    icon: FaUserTie,
    title: 'BARBING',
    description: 'Clean cuts, sharp styles.',
  },
  {
    icon: FaHeartbeat,
    title: 'BRAIDING',
    description: 'Neat, trendy & long-lasting braids.',
  },
  {
    icon: FaLeaf,
    title: 'DREADLOCKS',
    description: 'Professional locks & maintenance.',
  },
  {
    icon: FaSpa,
    title: 'REVAMPING',
    description: 'Give your hair a fresh new look.',
  },
  {
    icon: FaShoePrints,
    title: 'PEDICURE',
    description: 'Pamper your feet, feel refreshed.',
  },
  {
    icon: FaLock,
    title: 'INSTALLATION',
    description: 'We install, you shine.',
  },
  {
    icon: FaGem,
    title: 'PIERCING',
    description: 'Ear & nose piercing.',
  },
]

const whyChooseUs = [
  {
    number: '01',
    title: 'Professional Team',
    description: 'Experienced stylists dedicated to your beauty',
  },
  {
    number: '02',
    title: 'Clean Environment',
    description: 'Hygienic and comfortable salon space',
  },
  {
    number: '03',
    title: 'Premium Services',
    description: 'Quality products and professional techniques',
  },
  {
    number: '04',
    title: 'Quick Service',
    description: 'Efficient service without compromising quality',
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <Image
            src="/herotwo.jpeg"
            alt="Instyle Salon Interior"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
            <p className="text-lg md:text-xl mb-4 tracking-widest font-light">WELCOME TO</p>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 text-balance">
              INSTYLE UNISEX SALON
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light text-pretty">
              Your Beauty, Our Passion
            </p>
            <p className="text-lg mb-8 text-gray-200 max-w-2xl mx-auto">
              Experience professional grooming and styling in a clean, comfortable, and welcoming environment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/2348161566737?text=Hello%20Instyle%20Salon,%20I%20would%20like%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-foreground px-8 py-4 rounded text-lg font-semibold hover:opacity-90 transition inline-block"
              >
                Book Appointment
              </a>
              <Link
                href="/services"
                className="border-2 border-white text-white px-8 py-4 rounded text-lg font-semibold hover:bg-white hover:text-primary transition inline-block"
              >
                Our Services
              </Link>
            </div>
          </div>
        </section>

        {/* Services Overview - UPDATED SECTION ONLY */}
        <section className="py-20 md:py-28 bg-[#FAF8F5] border-b border-[#EAE6DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-accent text-xs font-semibold tracking-[0.25em] uppercase block mb-2">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-12 tracking-wide uppercase">
              Our Services
            </h2>

            {/* Redesigned horizontal minimalist grid matching the template */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-y-12 gap-x-6 justify-center">
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center group transition-all duration-300 text-center"
                  >
                    {/* Minimalist Gold Icon Wrapper */}
                    <div className="w-16 h-16 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                      <IconComponent className="text-accent text-4xl stroke-[0.5px]" />
                    </div>
                    {/* Service Title */}
                    <h3 className="text-xs font-bold tracking-[0.15em] text-foreground mb-2 uppercase">
                      {service.title}
                    </h3>
                    {/* Short Description */}
                    <p className="text-[11px] leading-relaxed text-muted-foreground max-w-[150px] mx-auto">
                      {service.description}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-block bg-black hover:bg-black/90 text-white px-8 py-3 text-xs tracking-widest font-bold uppercase transition duration-300"
              >
                View All Services &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-accent font-semibold tracking-wider mb-2">WHY CHOOSE INSTYLE?</p>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                  Excellence in Every Detail
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  At Instyle Unisex Salon, we believe that quality salon services go beyond just the haircut or style. 
                  It&apos;s about creating an experience where you feel valued, comfortable, and confident leaving our salon.
                </p>

                <div className="space-y-6">
                  {whyChooseUs.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <span className="text-4xl font-serif font-bold text-accent">{item.number}</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-foreground mb-2">
                          {item.title}
                        </h4>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative h-96 md:h-full min-h-96">
                <Image
                  src="/hero.jpeg"
                  alt="Professional barbing service"
                  fill
                  className="object-cover rounded-lg shadow-xl"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-accent font-semibold tracking-wider mb-2">OUR WORK</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
                Gallery
              </h2>
              <p className="text-lg text-muted-foreground">
                See the quality and artistry of our work
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                { src: '/gallery-1.png', alt: 'Beautiful Nigerian box braids' },
                { src: '/gallery-2.png', alt: 'Professional Nigerian fade haircut' },
                { src: '/gallery-3.png', alt: 'Stunning Nigerian dreadlocks' },
              ].map((image, i) => (
                <div key={i} className="relative h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover hover:scale-110 transition duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/gallery"
                className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded font-semibold hover:opacity-90 transition"
              >
                View Full Gallery
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Transform Your Look?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Book your appointment with us today and experience premium salon services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/2348161566737?text=Hello%20Instyle%20Salon,%20I%20would%20like%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-foreground px-8 py-4 rounded text-lg font-semibold hover:opacity-90 transition inline-block"
              >
                WhatsApp Us
              </a>
              <a
                href="tel:08161566737"
                className="border-2 border-primary-foreground text-primary-foreground px-8 py-4 rounded text-lg font-semibold hover:bg-primary-foreground hover:text-primary transition inline-block"
              >
                Call Us
              </a>
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-accent text-5xl mb-4 flex justify-center">📍</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Location</h3>
                <p className="text-muted-foreground">
                  Mama Ope Building, Adjacent Food, DSTV Bus Stop, Akala Express, Ibadan, Oyo State
                </p>
              </div>
              <div className="text-center">
                <div className="text-accent text-5xl mb-4 flex justify-center">📞</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Phone</h3>
                <p className="text-muted-foreground">
                  <a href="tel:08161566737" className="hover:text-accent transition">
                    08161566737
                  </a>
                  <br />
                  <a href="tel:08106538947" className="hover:text-accent transition">
                    08106538947
                  </a>
                </p>
              </div>
              <div className="text-center">
                <div className="text-accent text-5xl mb-4 flex justify-center">💬</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">WhatsApp</h3>
                <p className="text-muted-foreground">
                  <a
                    href="https://wa.me/2348161566737"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition"
                  >
                    Chat with us
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

