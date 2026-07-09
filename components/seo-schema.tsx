export function SeoSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://instyleunisexsalon.com',
    name: 'Instyle Unisex Salon',
    image: 'https://instyleunisexsalon.com/salon-hero.png',
    description: 'Professional unisex salon offering barbing, braiding, dreadlocks, hair installation, pedicure, and revamping services',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Mama Ope Building, Adjacent Food, DSTV Bus Stop, Akala Express',
      addressLocality: 'Ibadan',
      addressRegion: 'Oyo State',
      postalCode: '200001',
      addressCountry: 'NG',
    },
    telephone: ['+2348161566737', '+2348106538947'],
    url: 'https://instyleunisexsalon.com',
    priceRange: '₦₦',
    sameAs: [
      'https://www.instagram.com/instyle__unisexsalon',
      'https://www.tiktok.com/@instyle.unisex.salon',
      'https://www.facebook.com/instyleunisexsalon',
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '7.3775',
      longitude: '3.9470',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '19:00',
      },
    ],
    hasMap: 'https://maps.google.com/?q=Mama+Ope+Building,+Akala+Express,+Ibadan',
    servesCuisine: 'Hair & Beauty Services',
    department: [
      {
        '@type': 'LocalBusiness',
        name: 'Barbing Services',
        description: 'Professional haircuts, fades, and grooming',
      },
      {
        '@type': 'LocalBusiness',
        name: 'Braiding Services',
        description: 'Expert braiding, box braids, cornrows',
      },
      {
        '@type': 'LocalBusiness',
        name: 'Dreadlock Services',
        description: 'Professional dreadlock creation and maintenance',
      },
      {
        '@type': 'LocalBusiness',
        name: 'Hair Installation',
        description: 'Quality hair extensions and installations',
      },
      {
        '@type': 'LocalBusiness',
        name: 'Pedicure Services',
        description: 'Professional foot care and nail services',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      telephone: '+2348161566737',
      contactOption: 'TollFree',
      areaServed: 'Ibadan, Oyo State, Nigeria',
      availableLanguage: ['en'],
    },
    review: [
      {
        '@type': 'Review',
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
        },
        author: {
          '@type': 'Person',
          name: 'Professional Stylists',
        },
        reviewBody: 'Best professional salon services in Ibadan',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      bestRating: '5',
      worstRating: '1',
      ratingCount: '100',
    },
    founder: {
      '@type': 'Organization',
      name: 'Instyle Unisex Salon Team',
    },
    disambiguatingDescription: 'Professional hair and beauty salon at Akala Express, Ibadan',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      suppressHydrationWarning
    />
  )
}
