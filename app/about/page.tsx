import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'

export const metadata = {
  title: 'About Us | Instyle Unisex Salon',
  description:
    'Learn about Instyle Unisex Salon - a professional salon in Akala Express, Ibadan dedicated to providing quality beauty and grooming services.',
  keywords: 'about salon, professional salon, Instyle Salon Ibadan',
}

export default function About() {
  return (
    <>
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Us</h1>
            <p className="text-lg text-primary-foreground/90">
              Your trusted salon for professional beauty and grooming services
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="relative h-96 md:h-full min-h-96">
                <Image
                  src="/salon-hero.png"
                  alt="Instyle Unisex Salon"
                  fill
                  className="object-cover rounded-lg shadow-xl"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                  Welcome to Instyle Unisex Salon
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  At Instyle Unisex Salon, we are committed to helping you look your best with professional
                  beauty and grooming services in a clean, comfortable, and welcoming environment.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  Whether you&apos;re looking for a fresh haircut, flawless braids, stylish dreadlocks, or quality
                  nail care, our experienced team is dedicated to delivering exceptional results that leave you
                  feeling confident and beautiful.
                </p>
                <p className="text-lg text-muted-foreground">
                  Your beauty is our passion, and we pride ourselves on providing personalized service tailored to
                  your unique style and preferences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission & Vision */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-8 bg-background rounded-lg">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide professional, high-quality beauty and grooming services that help our clients feel
                  confident, beautiful, and valued. We are committed to maintaining the highest standards of
                  hygiene, professionalism, and customer service.
                </p>
              </div>
              <div className="p-8 bg-background rounded-lg">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the most trusted and preferred unisex salon in Ibadan, known for our exceptional services,
                  professional team, and commitment to excellence. We aim to create a welcoming space where every
                  client feels special and appreciated.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-serif font-bold text-foreground text-center mb-16">
              Why Choose Instyle?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="p-8 bg-white rounded-lg shadow-lg text-center">
                <div className="text-5xl mb-4 flex justify-center">👥</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Professional Team</h3>
                <p className="text-muted-foreground">
                  Our experienced stylists are trained in the latest techniques and dedicated to your beauty.
                </p>
              </div>
              <div className="p-8 bg-white rounded-lg shadow-lg text-center">
                <div className="text-5xl mb-4 flex justify-center">✨</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Premium Quality</h3>
                <p className="text-muted-foreground">
                  We use high-quality products and techniques to ensure the best results for every client.
                </p>
              </div>
              <div className="p-8 bg-white rounded-lg shadow-lg text-center">
                <div className="text-5xl mb-4 flex justify-center">🛡️</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Clean & Hygienic</h3>
                <p className="text-muted-foreground">
                  We maintain the highest standards of cleanliness and sanitation for your safety and comfort.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-white rounded-lg shadow-lg text-center">
                <div className="text-5xl mb-4 flex justify-center">💰</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Affordable Pricing</h3>
                <p className="text-muted-foreground">
                  Quality services at competitive prices that won&apos;t break the bank.
                </p>
              </div>
              <div className="p-8 bg-white rounded-lg shadow-lg text-center">
                <div className="text-5xl mb-4 flex justify-center">⏱️</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Quick Service</h3>
                <p className="text-muted-foreground">
                  Efficient service without compromising on quality or attention to detail.
                </p>
              </div>
              <div className="p-8 bg-white rounded-lg shadow-lg text-center">
                <div className="text-5xl mb-4 flex justify-center">🤝</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Personal Touch</h3>
                <p className="text-muted-foreground">
                  Every client is treated with care and respect as we work to meet your unique needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-serif font-bold text-foreground text-center mb-16">
              Visit Us
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-6">Location</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Address</h4>
                    <p className="text-muted-foreground">
                      Mama Ope Building, Adjacent Food, DSTV Bus Stop, Akala Express, Ibadan, Oyo State
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Phone</h4>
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
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Hours</h4>
                    <p className="text-muted-foreground">
                      Monday - Sunday: 8:00 AM - 7:00 PM
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Follow Us</h4>
                    <p className="text-muted-foreground">
                      Instagram: @instyle_unisexsalon<br />
                      TikTok: @instyle.unisex.sa<br />
                      Facebook: Instyle Unisex Salon
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-96 md:h-full min-h-96 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.2366859651996!2d3.8876!3d7.3969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sAkala%20Express%2C%20Ibadan!2s7.3969%C2%B0N%203.8876%C2%B0E!5e0!3m2!1sen!2sng!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Experience Instyle Today
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Visit us or book your appointment online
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
