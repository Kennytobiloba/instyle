import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'

const galleryImages = [
  {
    src: '/gallery-1.png',
    alt: 'Beautiful Nigerian box braids hairstyle',
    category: 'Braiding',
  },
  {
    src: '/gallery-2.png',
    alt: 'Professional Nigerian barbing with line design',
    category: 'Barbing',
  },
  {
    src: '/gallery-3.png',
    alt: 'Stunning Nigerian dreadlocks styling',
    category: 'Dreadlocks',
  },
  {
    src: '/salon-hero.png',
    alt: 'Modern Ibadan salon interior with Yoruba aesthetic',
    category: 'Environment',
  },
  {
    src: '/barbing.png',
    alt: 'Professional fade haircut service',
    category: 'Professional Cuts',
  },
  {
    src: '/braiding.png',
    alt: 'Expert Fulani braids and cornrows',
    category: 'Protective Styles',
  },
]

export const metadata = {
  title: 'Gallery | Instyle Unisex Salon',
  description:
    'Browse our gallery showcasing professional barbing, braiding, hair installation, and styling services at Instyle Salon Ibadan.',
  keywords: 'salon gallery, haircut gallery, braiding styles, professional salon work',
}

export default function Gallery() {
  return (
    <>
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Gallery</h1>
            <p className="text-lg text-primary-foreground/90">
              Showcase of our professional work and quality services
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end justify-start p-4">
                    <div>
                      <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                        {image.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Inspired by Our Work?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Get your own transformation with Instyle Unisex Salon
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/2348161566737?text=I%20love%20your%20gallery%20and%20would%20like%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-foreground px-8 py-4 rounded text-lg font-semibold hover:opacity-90 transition inline-block"
              >
                Book Now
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
      </main>
      <Footer />
    </>
  )
}
