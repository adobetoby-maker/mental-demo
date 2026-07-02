import type { Metadata } from 'next'
import Link from 'next/link'
import { PhysicianCard } from '@/components/PhysicianCard'
import { siteContent } from '@/lib/content'

export const metadata: Metadata = {
  title: `About Us | ${siteContent.practiceName}`,
  description: `Learn about ${siteContent.practiceName}, our mission, and ${siteContent.physicianName} in ${siteContent.city}, ${siteContent.state}.`,
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Page header */}
      <section
        className="py-12"
        style={{ backgroundColor: siteContent.primaryColor }}
        aria-label="Page header"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-white/60">
              <li>
                <Link href="/" className="hover:text-white transition-colors duration-150">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li aria-current="page" className="text-white font-medium">
                About
              </li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">About Us</h1>
          <p className="text-white/70 mt-2 max-w-xl">
            Serving {siteContent.city}, {siteContent.state} with trusted {siteContent.specialty} care.
          </p>
        </div>
      </section>

      {/* Practice Story */}
      <section className="py-16" aria-labelledby="story-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2
              id="story-heading"
              className="text-2xl font-bold mb-4"
              style={{ color: siteContent.primaryColor }}
            >
              Our Story
            </h2>
            <p className="text-gray-600 leading-relaxed text-base sm:text-lg">{siteContent.story}</p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section
        className="py-14"
        style={{ backgroundColor: siteContent.bgLightColor }}
        aria-labelledby="mission-heading"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
          <div className="flex gap-4 items-start">
            <div
              className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: siteContent.primaryColor }}
              aria-hidden="true"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h2
                id="mission-heading"
                className="text-xl font-bold mb-3"
                style={{ color: siteContent.primaryColor }}
              >
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg italic">
                &ldquo;{siteContent.mission}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Physician Card */}
      <section className="py-16" aria-labelledby="physician-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="physician-heading"
            className="text-2xl font-bold mb-8 text-center"
            style={{ color: siteContent.primaryColor }}
          >
            Meet Our Physician
          </h2>
          <div className="max-w-3xl mx-auto">
            <PhysicianCard />
          </div>

          {/* Extended credentials / education */}
          <div className="max-w-3xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3
                className="text-base font-bold mb-3"
                style={{ color: siteContent.primaryColor }}
              >
                Education & Training
              </h3>
              <p className="text-sm text-gray-600">{siteContent.physicianEducation}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3
                className="text-base font-bold mb-3"
                style={{ color: siteContent.primaryColor }}
              >
                Specialty
              </h3>
              <p className="text-sm text-gray-600">
                {siteContent.physicianTitle} specializing in {siteContent.specialty}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section
        className="py-14"
        style={{ backgroundColor: siteContent.bgLightColor }}
        aria-labelledby="location-heading"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
          <h2
            id="location-heading"
            className="text-2xl font-bold mb-8"
            style={{ color: siteContent.primaryColor }}
          >
            Location &amp; Hours
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-3">Address</h3>
              <address className="text-gray-600 text-sm not-italic leading-relaxed">
                {siteContent.address}
                <br />
                {siteContent.city}, {siteContent.state} {siteContent.zip}
                <br />
                <a
                  href={`tel:${siteContent.phone}`}
                  className="hover:underline mt-2 inline-block"
                  style={{ color: siteContent.secondaryColor }}
                >
                  {siteContent.phone}
                </a>
                <br />
                <a
                  href={`mailto:${siteContent.email}`}
                  className="hover:underline"
                  style={{ color: siteContent.secondaryColor }}
                >
                  {siteContent.email}
                </a>
              </address>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-3">Office Hours</h3>
              <ul className="text-gray-600 text-sm space-y-1.5">
                <li className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="font-medium">8:00 AM – 5:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">9:00 AM – 1:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-red-500">Closed</span>
                </li>
              </ul>
              {/* [DEMO] Update with real office hours */}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-white" aria-labelledby="about-cta-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="about-cta-heading"
            className="text-2xl font-bold mb-4"
            style={{ color: siteContent.primaryColor }}
          >
            Schedule an Appointment
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">{siteContent.bookingNote}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/appointments"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold text-white transition-colors duration-150 cursor-pointer"
              style={{ backgroundColor: siteContent.primaryColor }}
            >
              Book Appointment
            </Link>
            <a
              href={`tel:${siteContent.phone}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold border-2 transition-colors duration-150 cursor-pointer"
              style={{ borderColor: siteContent.primaryColor, color: siteContent.primaryColor }}
            >
              {siteContent.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
