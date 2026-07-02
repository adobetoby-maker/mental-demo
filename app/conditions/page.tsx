'use client'

import { useState } from 'react'
import Link from 'next/link'
import { siteContent } from '@/lib/content'

function ConditionAccordion({
  name,
  description,
  index,
}: {
  name: string
  description: string
  index: number
}) {
  const [open, setOpen] = useState(false)
  const id = `condition-${index}`

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden hover:border-blue-200 transition-colors duration-200">
      <button
        id={`${id}-btn`}
        className="w-full flex items-center justify-between p-5 bg-white text-left cursor-pointer hover:bg-gray-50 transition-colors duration-150"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
      >
        <span
          className="text-base font-semibold"
          style={{ color: siteContent.primaryColor }}
        >
          {name}
        </span>
        <svg
          className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{ color: siteContent.primaryColor }}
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
          <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-4">{description}</p>
          <Link
            href="/appointments"
            className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-150 cursor-pointer hover:underline"
            style={{ color: siteContent.secondaryColor }}
          >
            Learn About Treatment
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  )
}

export default function ConditionsPage() {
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
                Conditions
              </li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Conditions We Treat
          </h1>
          <p className="text-white/70 mt-2 max-w-xl">
            Expert evaluation and treatment for a wide range of {siteContent.medicalSpecialty} conditions.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
            At {siteContent.practiceName}, we provide comprehensive evaluation, diagnosis, and
            treatment for patients experiencing a variety of conditions. Our experienced team
            takes a personalized approach — working with each patient to develop a care plan
            that addresses their specific needs and goals.
          </p>
        </div>
      </section>

      {/* Conditions accordion */}
      <section
        className="py-10 pb-16"
        style={{ backgroundColor: siteContent.bgLightColor }}
        aria-labelledby="conditions-heading"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2
            id="conditions-heading"
            className="text-2xl font-bold mb-8"
            style={{ color: siteContent.primaryColor }}
          >
            Conditions We Treat
          </h2>

          <div className="space-y-3">
            {siteContent.conditions.map((condition, index) => (
              <ConditionAccordion
                key={condition.name}
                name={condition.name}
                description={condition.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-white" aria-labelledby="conditions-cta-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="conditions-cta-heading"
            className="text-2xl font-bold mb-4"
            style={{ color: siteContent.primaryColor }}
          >
            Not Sure If We Can Help?
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Call us to speak with our care team — we&apos;ll help determine the right next step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/appointments"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold text-white transition-colors duration-150 cursor-pointer"
              style={{ backgroundColor: siteContent.primaryColor }}
            >
              Book a Consultation
            </Link>
            <a
              href={`tel:${siteContent.phone}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold border-2 transition-colors duration-150 cursor-pointer"
              style={{
                borderColor: siteContent.primaryColor,
                color: siteContent.primaryColor,
              }}
            >
              Call {siteContent.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
