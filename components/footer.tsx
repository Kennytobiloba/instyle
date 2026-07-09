import Link from 'next/link'
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaInstagram, FaTiktok, FaFacebook } from 'react-icons/fa'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold font-serif mb-4">INSTYLE</h3>
            <p className="text-sm text-primary-foreground/80">
              Your beauty, our passion. Professional grooming and styling services in Ibadan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-accent transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-accent transition-colors cursor-pointer">Barbing</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Braiding</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Dreadlocks</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Hair Installation</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Pedicure</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1 text-accent flex-shrink-0" />
                <p>Mama Ope Building, Adjacent Food, DSTV Bus Stop, Akala Express, Ibadan, Oyo State</p>
              </div>
              <div className="flex items-center gap-2">
                <FaPhone className="text-accent" />
                <a href="tel:08161566737" className="hover:text-accent transition-colors">
                  08161566737
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FaWhatsapp className="text-accent" />
                <a
                  href="https://wa.me/2348161566737"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex justify-center gap-6 mb-6">
            <a
              href="https://www.instagram.com/instyle__unisexsalon?igsh=MWZkMHhlN21zY2xsaQ%3D%3D&utm_source=qrm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:opacity-80 transition"
              aria-label="Instagram - Instyle Unisex Salon"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="https://www.tiktok.com/@instyle.unisex.salon?_r=1&_t=ZS-97t9STAvy5t"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:opacity-80 transition"
              aria-label="TikTok - Instyle Unisex Salon"
            >
              <FaTiktok size={24} />
            </a>
            <a
              href="https://facebook.com/instyleunisexsalon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:opacity-80 transition"
              aria-label="Facebook - Instyle Unisex Salon"
            >
              <FaFacebook size={24} />
            </a>
          </div>

          <div className="text-center text-sm text-primary-foreground/70">
            <p>
              &copy; {new Date().getFullYear()} Instyle Unisex Salon. All rights reserved.
            </p>
            <p className="mt-2">
              📍 DSTV Bus Stop, Akala Express, Ibadan | 📞 08161566737
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/2348161566737?text=Hello%20Instyle%20Salon,%20I%20would%20like%20to%20know%20more"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition z-40 flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <FaWhatsapp size={24} />
      </a>
    </footer>
  )
}
