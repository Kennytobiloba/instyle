import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import { 
  FaUserTie, 
  FaHeartbeat, 
  FaLeaf, 
  FaSpa, 
  FaShoePrints, 
  FaLock, 
  FaGem 
} from 'react-icons/fa'

const serviceDetails = [
  {
    id: 'barbing',
    title: 'BARBING',
    icon: FaUserTie,
    description: 'Clean cuts, sharp styles, and professional grooming tailored to you.',
    image: '/barbing.png',
    features: ['Modern fade cuts', 'Traditional styles', 'Beard grooming', 'Hair conditioning'],
    keywords: 'Barbing, professional haircuts, men grooming, Ibadan',
  },
  {
    id: 'braiding',
    title: 'BRAIDING',
    icon: FaHeartbeat,
    description: 'Neat, trendy, and long-lasting braids crafted by experts.',
    image: '/braiding.png',
    features: ['Box braids', 'Cornrows', 'Goddess braids', 'Protective styles'],
    keywords: 'Braiding, protective hairstyles, box braids, braiding salon Ibadan',
  },
  {
    id: 'dreadlocks',
    title: 'DREADLOCKS',
    icon: FaLeaf,
    description: 'Professional locks creation, styling, and premium maintenance.',
    image: '/gallery-1.png',
    features: ['Loc installation', 'Loc maintenance', 'Loc restoration', 'Retwisting'],
    keywords: 'Dreadlocks, locs, professional loc specialist, Ibadan',
  },
  {
    id: 'revamping',
    title: 'REVAMPING',
    icon: FaSpa,
    description: 'Give your hair a fresh look with deep restoration treatments.',
    image: '/salon-hero.png',
    features: ['Hair repair', 'Deep conditioning', 'Hair strengthening', 'Moisture treatment'],
    keywords: 'Hair revamping, hair restoration, damaged hair treatment',
  },
  {
    id: 'pedicure',
    title: 'PEDICURE',
    icon: FaShoePrints,
    description: 'Pamper your feet and hands with our soothing professional touch.',
    image: '/salon-hero.png',
    features: ['Foot massage', 'Nail care', 'Nail polish', 'Foot treatment'],
    keywords: 'Pedicure, foot care, nail care, salon services Ibadan',
  },
  {
    id: 'hair-installation',
    title: 'INSTALLATION',
    icon: FaLock,
    description: 'Flawless hair extensions and installations done with precision.',
    image: '/braiding.png',
    features: ['Sew-in extensions', 'Glue-in extensions', 'Hair maintenance', 'Extension removal'],
    keywords: 'Hair installation, hair extensions, weave installation Ibadan',
  },
  {
    id: 'piercing',
    title: 'PIERCING',
    icon: FaGem,
    description: 'Safe, hygienic, and precise ear and nose piercing services.',
    image: '/gallery-1.png', // Add a relevant image if available
    features: ['Lobe piercing', 'Helix piercing', 'Nose piercing', 'Hygienic aftercare'],
    keywords: 'Piercing, body piercing, ear piercing Ibadan',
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
    <div className="bg-[#FAF8F5] text-[#1A1A1A] font-sans antialiased">
      <Header />
      <main>
        {/* Page Hero - Luxury Styling */}
        <section className="relative bg-[#111] text-[#FAF8F5] py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C4A46C_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.2em] uppercase block mb-3">
              Premium Grooming
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-tight">
              Our Services
            </h1>
            <div className="w-16 h-[1px] bg-[#C4A46C] mx-auto mb-6"></div>
            <p className="text-sm md:text-base text-gray-400 max-w-lg mx-auto uppercase tracking-wider">
              Your Beauty. Our Passion.
            </p>
          </div>
        </section>

        {/* Services Grid Section - Styled Exactly Like the "Our Services" Card Layout */}
        <section className="py-20 md:py-28 bg-[#FAF8F5] border-b border-[#EAE6DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.25em] uppercase block mb-2">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#111] mb-12 tracking-wide uppercase">
              Our Services
            </h2>

            {/* Grid styling to match the horizontal column design */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-y-12 gap-x-6 justify-center">
              {serviceDetails.map((service) => {
                const IconComponent = service.icon
                return (
                  <div
                    key={service.id}
                    className="flex flex-col items-center group transition-all duration-300"
                  >
                    {/* Minimalist Icon Wrapper */}
                    <div className="w-16 h-16 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                      <IconComponent className="text-[#C4A46C] text-3xl stroke-[1px]" />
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
          </div>
        </section>

        {/* Detailed Interactive Section with Images */}
        <section className="bg-white">
          {serviceDetails.map((service, index) => (
            <div
              key={service.id}
              className={`py-16 md:py-24 border-b border-[#FAF8F5] ${
                index % 2 === 1 ? 'bg-[#FAF8F5]' : 'bg-white'
              }`}
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                  
                  {/* Image Div */}
                  <div className={`relative h-80 md:h-[450px] overflow-hidden rounded-sm group ${
                    index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'
                  }`}>
                    <div className="absolute inset-0 bg-[#111]/10 z-10 transition-opacity duration-300 group-hover:opacity-0" />
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  {/* Text Details Div */}
                  <div className={index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}>
                    <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.2em] uppercase block mb-2">
                      Experience Excellence
                    </span>
                    <h2 className="text-2xl md:text-3.5xl font-serif font-bold text-[#111] mb-4 tracking-wide uppercase">
                      {service.title}
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    
                    <h4 className="text-xs font-bold text-[#111] tracking-wider uppercase mb-3">
                      Included Services:
                    </h4>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 mb-8">
                      {service.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-xs text-gray-500"
                        >
                          <span className="w-1.5 h-1.5 bg-[#C4A46C] rotate-45 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={`https://wa.me/2348161566737?text=I%20would%20like%20to%20book%20an%20appointment%20for%20${encodeURIComponent(service.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border border-[#C4A46C] text-[#C4A46C] hover:bg-[#C4A46C] hover:text-white px-6 py-3 text-xs tracking-widest font-bold uppercase transition duration-300"
                    >
                      Book Service
                    </a>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-[#111] text-[#FAF8F5] relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C4A46C_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-[#C4A46C] text-xs font-semibold tracking-[0.25em] uppercase block mb-3">
              Reservations
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 tracking-wide">
              Ready to Experience Luxury?
            </h2>
            <p className="text-sm text-gray-400 mb-8 max-w-md mx-auto uppercase tracking-widest leading-relaxed">
              Book your session today and let our premier specialists pamper you.
            </p>
            <a
              href="https://wa.me/2348161566737?text=Hello%20Instyle%20Salon,%20I%20would%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C4A46C] text-white px-8 py-4 text-xs tracking-widest font-bold uppercase hover:bg-[#b09058] transition duration-300 inline-block"
            >
              Book Appointment
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}