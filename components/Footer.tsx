import Link from 'next/link'
import { siteContent } from '@/lib/content'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Conditions', href: '/conditions' },
  { label: 'Patient Resources', href: '/patient-resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'Book Appointment', href: '/appointments' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  const firstFourServices = siteContent.services.slice(0, 4)
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="text-white pt-12 pb-6"
      style={{ backgroundColor: siteContent.primaryColor }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Three-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/20">
          {/* Column 1: Practice info */}
          <div>
            <h3 className="text-lg font-bold mb-2">{siteContent.practiceName}</h3>
            <p className="text-white/70 text-sm mb-4">{siteContent.tagline}</p>
            <p className="text-white/60 text-xs leading-relaxed">
              Providing expert {siteContent.specialty} care to {siteContent.city},{' '}
              {siteContent.state} and surrounding communities.
            </p>
          </div>

          {/* Column 2: Quick Links + Services */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-3">
                Quick Links
              </h4>
              <ul className="space-y-1.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-3">
                Services
              </h4>
              <ul className="space-y-1.5">
                {firstFourServices.map((service) => (
                  <li key={service.name}>
                    <Link
                      href="/services"
                      className="text-white/70 hover:text-white text-sm transition-colors duration-150"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-3">
              Contact Us
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>
                  {siteContent.address}
                  <br />
                  {siteContent.city}, {siteContent.state} {siteContent.zip}
                </span>
              </li>
              <li className="flex gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href={`tel:${siteContent.phone}`}
                  className="hover:text-white transition-colors duration-150"
                >
                  {siteContent.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href={`mailto:${siteContent.email}`}
                  className="hover:text-white transition-colors duration-150"
                >
                  {siteContent.email}
                </a>
              </li>
              <li className="flex gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>
                  Mon–Fri: 8:00 AM – 5:00 PM
                  <br />
                  Sat: 9:00 AM – 1:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Insurance logos row */}
        <div className="py-6 border-b border-white/20">
          <p className="text-xs text-white/50 uppercase tracking-wider mb-3 text-center">
            Accepted Insurance
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {siteContent.insurance.map((plan) => (
              <span
                key={plan}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70"
              >
                {plan}
              </span>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-4 pb-2">
          <p className="text-white/40 text-xs text-center leading-relaxed max-w-3xl mx-auto">
            This website is for informational purposes only and does not constitute medical
            advice. If you are experiencing a medical emergency, please call 911 or go to your
            nearest emergency room. The information provided here is not a substitute for
            professional medical advice, diagnosis, or treatment.
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-4 text-center">
          <p className="text-white/40 text-xs">
            &copy; {currentYear} {siteContent.practiceName}. All rights reserved. |{' '}
            <Link href="/contact" className="hover:text-white/70 transition-colors duration-150">
              Contact Us
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
