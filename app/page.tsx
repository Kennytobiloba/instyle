
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { 
  FaUserTie, 
  FaHeartbeat, 
  FaLeaf, 
  FaSpa, 
  FaShoePrints, 
  FaLock, 
  FaGem 
} from 'react-icons/fa'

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
    icon: () => (
      <svg className="w-6 h-6 text-[#C4A46C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Professional Stylists',
  },
  {
    icon: () => (
      <svg className="w-6 h-6 text-[#C4A46C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Quality Products & Tools',
  },
  {
    icon: () => (
      <svg className="w-6 h-6 text-[#C4A46C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
      </svg>
    ),
    title: 'Clean & Cozy Environment',
  },
  {
    icon: () => (
      <svg className="w-6 h-6 text-[#C4A46C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Customer Satisfaction',
  },
]

export default function Home() {
  return (
    <div className="bg-[#FAF8F5] text-[#111111] font-sans antialiased">
      <Header />
      <main>
        
        {/* HERO SECTION - Styled exactly like the template */}
        <section className="relative min-h-screen bg-[#0A0A0A] text-[#FAF8F5] flex items-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column Text details */}
              <div className="lg:col-span-5 space-y-6 z-10">
                <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.25em] uppercase block">
                  Welcome To
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight">
                  INSTYLE <br />
                  <span className="text-white/90">UNISEX SALON</span>
                </h1>
                <p className="font-serif italic text-xl text-[#C4A46C] tracking-wide">
                  Your Beauty. Our Passion.
                </p>
                <div className="w-16 h-[1px] bg-[#C4A46C]" />
                <p className="text-sm text-gray-400 leading-relaxed max-w-md">
                  We provide premium beauty and grooming services for both men and women. Step into a world of style, comfort and professional care.
                </p>
                
                {/* CTA Action buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="https://wa.me/2348161566737?text=Hello%20Instyle%20Salon,%20I%20would%20like%20to%20book%20an%20appointment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#C4A46C] hover:bg-[#b09058] text-white px-6 py-3 text-xs tracking-widest font-bold uppercase transition duration-300"
                  >
                    Book Appointment &rarr;
                  </a>
                  <Link
                    href="/services"
                    className="border border-gray-600 hover:border-white text-gray-300 hover:text-white px-6 py-3 text-xs tracking-widest font-bold uppercase transition duration-300"
                  >
                    Our Services
                  </Link>
                </div>

                {/* Sub info section mirroring bottom bar */}
                <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10 text-xs text-gray-400">
                  <div>
                    <span className="text-[#C4A46C] block mb-1">📞 CALL / WHATSAPP</span>
                    <a href="tel:08161566737" className="hover:text-white">08161566737</a>
                  </div>
                  <div>
                    <span className="text-[#C4A46C] block mb-1">📍 LOCATION</span>
                    <p className="leading-relaxed">Akala Express, Ibadan</p>
                  </div>
                </div>
              </div>

              {/* Right Column collage layout matching image design */}
              <div className="lg:col-span-7 relative h-[500px] sm:h-[600px] w-full grid grid-cols-12 gap-4">
                <div className="col-span-8 relative h-full rounded-sm overflow-hidden">
                  <Image
                    src="/herotwo.jpeg" 
                    alt="Instyle Main Stylist braiding hair"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 70vw, 40vw"
                  />
                </div>
                <div className="col-span-4 flex flex-col gap-4 h-full">
                  <div className="relative h-1/2 rounded-sm overflow-hidden">
                    <Image
                      src="/barbing.png"
                      alt="Grooming details"
                      fill
                      className="object-cover"
                      sizes="20vw"
                    />
                  </div>
                  <div className="relative h-1/2 rounded-sm overflow-hidden">
                    <Image
                      src="/gallery-1.png"
                      alt="Hair dreadlocks"
                      fill
                      className="object-cover"
                      sizes="20vw"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICES LISTING - Exactly like the layout on the template mockup */}
        <section className="py-20 bg-[#FAF8F5] border-b border-[#EAE6DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.25em] uppercase block mb-2">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#111] mb-12 tracking-wide uppercase">
              Our Services
            </h2>

            {/* Horizontal-focused minimalist grid matching the template */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-y-12 gap-x-6 justify-center">
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center group transition-all duration-300"
                  >
                    {/* Minimalist Icon Wrapper */}
                    <div className="w-16 h-16 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-115">
                      <IconComponent className="text-[#C4A46C] text-4xl stroke-[0.5px]" />
                    </div>
                    {/* Service Title */}
                    <h3 className="text-xs font-bold tracking-[0.15em] text-[#111] mb-2 uppercase">
                      {service.title}
                    </h3>
                    {/* Short Description */}
                    <p className="text-[11px] leading-relaxed text-gray-500 max-w-[150px]">
                      {service.description}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-block bg-[#111] hover:bg-[#222] text-[#FAF8F5] px-8 py-3.5 text-xs tracking-widest font-bold uppercase transition duration-300"
              >
                View All Services &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* ABOUT / WHY CHOOSE US - Darker Theme Elegant Layout */}
        <section className="py-24 bg-[#111111] text-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column Image Collages */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="relative h-80 rounded-sm overflow-hidden">
                  <Image
                    src="/salon-hero.png"
                    alt="Why Choose Instyle"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
                <div className="relative h-80 rounded-sm overflow-hidden mt-8">
                  <Image
                    src="/barbing.png"
                    alt="Clean and cozy barbing"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
              </div>

              {/* Right Column Contents */}
              <div className="lg:col-span-6 space-y-6">
                <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.25em] uppercase block">
                  About Us
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-wide">
                  Why Choose Instyle?
                </h2>
                <p className="text-sm leading-relaxed text-gray-400">
                  At Instyle Unisex Salon, we don&apos;t just style – we create confidence. Our professional team is dedicated to delivering quality services in a clean, comfortable, and friendly environment.
                </p>

                {/* Styled inline grid exactly representing the logo elements in the mockup */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-10 pt-4">
                  {whyChooseUs.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div key={index} className="space-y-2">
                        <div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full mb-1">
                          <Icon />
                        </div>
                        <h4 className="text-xs font-bold tracking-wider uppercase text-white">
                          {item.title}
                        </h4>
                      </div>
                    )
                  })}
                </div>

                <div className="pt-6">
                  <Link
                    href="/about"
                    className="inline-block bg-[#C4A46C] hover:bg-[#b09058] text-white px-8 py-3.5 text-xs tracking-widest font-bold uppercase transition duration-300"
                  >
                    Learn More About Us &rarr;
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* GALLERY PREVIEW - Matching "OUR WORK SPEAKS GALLERY" style */}
        <section className="py-24 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.25em] uppercase block mb-2">
                Our Work Speaks
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#111] tracking-wide uppercase">
                Gallery
              </h2>
            </div>

            {/* Gallery Image display with sleek margins and elegant aspect-ratio */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
              {[
                { src: '/gallery-1.png', alt: 'Beautiful Nigerian box braids' },
                { src: '/gallery-2.png', alt: 'Professional Nigerian fade haircut' },
                { src: '/gallery-3.png', alt: 'Stunning Nigerian dreadlocks' },
                { src: '/salon-hero.png', alt: 'Elegant salon setup' },
                { src: '/braiding.png', alt: 'Professional installation styling' },
              ].map((image, i) => (
                <div key={i} className="relative h-72 group rounded-sm overflow-hidden shadow-sm">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-[#111]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/gallery"
                className="inline-block bg-[#111] hover:bg-[#222] text-[#FAF8F5] px-8 py-3.5 text-xs tracking-widest font-bold uppercase transition duration-300"
              >
                View Full Gallery &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* CTA BOOKING SECTION */}
        <section className="py-20 bg-[#111111] text-[#FAF8F5] relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C4A46C_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="w-12 h-12 rounded-full border border-[#C4A46C] flex items-center justify-center mx-auto mb-6">
              <span className="text-[#C4A46C] text-lg">📅</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-serif font-bold mb-4 tracking-wide uppercase">
              Book Your Appointment Today!
            </h2>
            <p className="text-xs text-gray-400 mb-8 max-w-md mx-auto uppercase tracking-widest leading-relaxed">
              Walk in or book an appointment for a premium beauty experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://wa.me/2348161566737?text=Hello%20Instyle%20Salon,%20I%20would%20like%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C4A46C] hover:bg-[#b09058] text-white px-8 py-4 text-xs tracking-widest font-bold uppercase transition duration-300 w-full sm:w-auto"
              >
                Chat on WhatsApp
              </a>
              <a
                href="tel:08161566737"
                className="border border-white/20 hover:border-white text-gray-300 hover:text-white px-8 py-4 text-xs tracking-widest font-bold uppercase transition duration-300 w-full sm:w-auto"
              >
                Book Appointment &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT INFO SECTION */}
        <section className="py-20 bg-[#FAF8F5] border-t border-[#EAE6DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-3">
                <span className="text-[#C4A46C] text-2xl block">📍</span>
                <h3 className="text-xs font-bold tracking-widest uppercase text-[#111]">Location</h3>
                <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">
                  Mama Ope Building, Adjacent Food, DSTV Bus Stop, Akala Express, Ibadan, Oyo State
                </p>
              </div>
              <div className="space-y-3">
                <span className="text-[#C4A46C] text-2xl block">📞</span>
                <h3 className="text-xs font-bold tracking-widest uppercase text-[#111]">Call / WhatsApp</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  <a href="tel:08161566737" className="hover:text-[#C4A46C] transition">
                    08161566737
                  </a>
                  <span className="block my-1" />
                  <a href="tel:08106538947" className="hover:text-[#C4A46C] transition">
                    08106538947
                  </a>
                </p>
              </div>
              <div className="space-y-3">
                <span className="text-[#C4A46C] text-2xl block">💬</span>
                <h3 className="text-xs font-bold tracking-widest uppercase text-[#111]">Chat with Us</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Our customer agents are online to help scheduling your sessions.
                  <br />
                  <a
                    href="https://wa.me/2348161566737"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C4A46C] font-semibold hover:underline block mt-2"
                  >
                    Open Live Chat
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

