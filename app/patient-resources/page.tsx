'use client'

import { useState } from 'react'
import Link from 'next/link'
import { InsuranceLogos } from '@/components/InsuranceLogos'
import { siteContent } from '@/lib/content'

function FaqAccordion({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false)
  const id = `faq-${index}`

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        id={`${id}-btn`}
        className="w-full flex items-center justify-between p-5 bg-white text-left cursor-pointer hover:bg-gray-50 transition-colors duration-150"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
      >
        <span className="text-sm font-semibold text-gray-800">{question}</span>
        <svg
          className={`w-5 h-5 flex-shrink-0 text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div
          id={id}
          role="region"
          aria-labelledby={`${id}-btn`}
          className="px-5 pb-5 bg-white border-t border-gray-100"
        >
          <p className="text-gray-600 text-sm leading-relaxed mt-4">{answer}</p>
        </div>
      )}
    </div>
  )
}

const bringToAppointment = [
  'Valid photo ID (driver\'s license or passport)',
  'Insurance card(s)',
  'List of current medications and dosages',
  'List of known allergies',
  'Any relevant medical records or test results',
  'Payment method for co-pays or fees',
  'Names and contact info for other treating physicians',
]

export default function PatientResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Page header */}
      <section
        className="py-12"
        style={{ backgroundColor: siteContent.primaryColor }}
        aria-label="Page header"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
                Patient Resources
              </li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Patient Resources</h1>
          <p className="text-white/70 mt-2">Everything you need before and after your visit.</p>
        </div>
      </section>

      {/* New Patient Forms */}
      <section className="py-16 bg-white" aria-labelledby="forms-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2
            id="forms-heading"
            className="text-2xl font-bold mb-2"
            style={{ color: siteContent.primaryColor }}
          >
            New Patient Forms
          </h2>
          <p className="text-gray-600 mb-8 text-sm">
            Download, complete, and bring these forms to your first appointment to save time.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'New Patient Registration', description: 'Personal and insurance information' },
              { name: 'Medical History Form', description: 'Health history and current medications' },
              { name: 'HIPAA Privacy Notice', description: 'How we protect your health information' },
              { name: 'Financial Policy Agreement', description: 'Payment and insurance policies' },
            ].map((form) => (
              <div
                key={form.name}
                className="flex items-start gap-4 p-5 rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-sm transition-all duration-200"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: siteContent.bgLightColor }}
                  aria-hidden="true"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: siteContent.primaryColor }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-grow">
                  <p className="font-semibold text-gray-900 text-sm">{form.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{form.description}</p>
                  {/* [DEMO] Replace href with real PDF URL */}
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-xs font-semibold mt-2 hover:underline transition-colors duration-150"
                    style={{ color: siteContent.secondaryColor }}
                  >
                    Download PDF
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Portal */}
      <section
        className="py-12"
        style={{ backgroundColor: siteContent.bgLightColor }}
        aria-labelledby="portal-heading"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div
            className="rounded-2xl p-8 text-white"
            style={{ backgroundColor: siteContent.primaryColor }}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-grow">
                <h2 id="portal-heading" className="text-xl font-bold mb-1">
                  Patient Portal
                </h2>
                <p className="text-white/80 text-sm mb-4">
                  View test results, request prescription refills, message your care team, and manage appointments — all online.
                </p>
                <a
                  href={siteContent.patientPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-colors duration-150 cursor-pointer"
                  style={{ backgroundColor: siteContent.accentColor, color: '#1a1a1a' }}
                >
                  Access Patient Portal
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <InsuranceLogos />

      {/* FAQ */}
      <section
        className="py-16"
        style={{ backgroundColor: siteContent.bgLightColor }}
        aria-labelledby="faq-heading"
      >
        {/* FAQPage JSON-LD hint — implement per specialty site for SEO benefit */}
        {/*
          <script type="application/ld+json">
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": siteContent.faq.map(f => ({
              "@type": "Question",
              "name": f.question,
              "acceptedAnswer": { "@type": "Answer", "text": f.answer }
            }))
          }
          </script>
        */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2
            id="faq-heading"
            className="text-2xl font-bold mb-2"
            style={{ color: siteContent.primaryColor }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm mb-8">
            Common questions from our patients. Don&apos;t see yours?{' '}
            <a href={`tel:${siteContent.phone}`} className="font-semibold hover:underline" style={{ color: siteContent.secondaryColor }}>
              Call us
            </a>.
          </p>

          <div className="space-y-3">
            {siteContent.faq.map((item, index) => (
              <FaqAccordion
                key={item.question}
                question={item.question}
                answer={item.answer}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="py-16 bg-white" aria-labelledby="bring-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2
            id="bring-heading"
            className="text-2xl font-bold mb-2"
            style={{ color: siteContent.primaryColor }}
          >
            What to Bring to Your Appointment
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Being prepared helps us provide the best possible care.
          </p>

          <ul className="space-y-3" role="list">
            {bringToAppointment.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <div
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: siteContent.primaryColor }}
                  aria-hidden="true"
                >
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700 text-sm">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 text-center">
            <Link
              href="/appointments"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold text-white transition-colors duration-150 cursor-pointer"
              style={{ backgroundColor: siteContent.primaryColor }}
            >
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
