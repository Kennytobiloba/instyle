'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useState } from 'react'
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaInstagram, FaTiktok, FaFacebook } from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Create WhatsApp message
    const message = `Hello! I'm ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`
    const encodedMessage = encodeURIComponent(message)
    const whatsappURL = `https://wa.me/2348161566737?text=${encodedMessage}`

    window.open(whatsappURL, '_blank')
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    })

    // Reset success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <>
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
            <p className="text-lg text-primary-foreground/90">
              Get in touch with Instyle Unisex Salon
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-8">
                  Get in Touch
                </h2>

                <div className="space-y-8">
                  {/* Location */}
                  <div>
                    <div className="flex items-start gap-4">
                      <FaMapMarkerAlt className="text-accent text-2xl mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          Visit Us
                        </h3>
                        <p className="text-muted-foreground">
                          Mama Ope Building, Adjacent Food, DSTV Bus Stop, Akala Express, Ibadan,
                          Oyo State
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <div className="flex items-start gap-4">
                      <FaPhone className="text-accent text-2xl mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          Call Us
                        </h3>
                        <a
                          href="tel:08161566737"
                          className="text-muted-foreground hover:text-accent transition"
                        >
                          08161566737
                        </a>
                        <br />
                        <a
                          href="tel:08106538947"
                          className="text-muted-foreground hover:text-accent transition"
                        >
                          08106538947
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <div className="flex items-start gap-4">
                      <FaWhatsapp className="text-green-500 text-2xl mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          WhatsApp
                        </h3>
                        <a
                          href="https://wa.me/2348161566737"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-accent transition"
                        >
                          Chat with us on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Hours */}
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="text-accent text-2xl mt-1 flex-shrink-0">⏰</div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          Working Hours
                        </h3>
                        <p className="text-muted-foreground">
                          Monday - Sunday: 8:00 AM - 7:00 PM
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social Media */}
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">
                      Follow Us
                    </h3>
                    <div className="flex gap-4">
                      <a
                        href="https://instagram.com/instyle_unisexsalon"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:opacity-70 transition"
                        aria-label="Instagram"
                      >
                        <FaInstagram size={28} />
                      </a>
                      <a
                        href="https://tiktok.com/@instyle.unisex.sa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:opacity-70 transition"
                        aria-label="TikTok"
                      >
                        <FaTiktok size={28} />
                      </a>
                      <a
                        href="https://facebook.com/instyleunisexsalon"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:opacity-70 transition"
                        aria-label="Facebook"
                      >
                        <FaFacebook size={28} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                  Send us a Message
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
                    Message sent! We&apos;ll respond to you on WhatsApp soon.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-muted rounded-lg focus:outline-none focus:border-accent"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-muted rounded-lg focus:outline-none focus:border-accent"
                      placeholder="Your email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-muted rounded-lg focus:outline-none focus:border-accent"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-muted rounded-lg focus:outline-none focus:border-accent"
                    >
                      <option value="">Select a service</option>
                      <option value="Barbing">Barbing</option>
                      <option value="Braiding">Braiding</option>
                      <option value="Dreadlocks">Dreadlocks</option>
                      <option value="Revamping">Revamping</option>
                      <option value="Pedicure">Pedicure</option>
                      <option value="Hair Installation">Hair Installation</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 border border-muted rounded-lg focus:outline-none focus:border-accent resize-none"
                      placeholder="Your message"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent text-accent-foreground px-8 py-3 rounded font-semibold hover:opacity-90 transition"
                  >
                    Send Message
                  </button>
                </form>

                <p className="text-sm text-muted-foreground mt-4 text-center">
                  We&apos;ll respond to you via WhatsApp shortly after sending the message.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-96 bg-gray-200 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.2366859651996!2d3.8876!3d7.3969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sAkala%20Express%2C%20Ibadan!2s7.3969%C2%B0N%203.8876%C2%B0E!5e0!3m2!1sen!2sng!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>
      <Footer />
    </>
  )
}
