// [DEMO] This file contains placeholder data for Dr. Samuel M. Bishop's mental health practice in Bend, OR.
// Replace all [DEMO] tagged items with real practice information before launch.

export interface Testimonial {
  name: string
  text: string
  rating: number
}

export interface ServiceItem {
  name: string
  description: string
  icon: string
}

export interface ConditionItem {
  name: string
  description: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  keyword: string
  author: string
  date: string
  readTime: string
  body: string
}

export interface SiteContent {
  practiceName: string
  tagline: string
  specialty: string
  patientJourney: string
  city: string
  state: string
  zip: string
  address: string
  phone: string
  email: string
  website: string
  physicianName: string
  physicianTitle: string
  physicianYears: string
  physicianBio: string
  physicianEducation: string
  physicianPhilosophy: string
  services: ServiceItem[]
  conditions: ConditionItem[]
  testimonials: Testimonial[]
  insurance: string[]
  story: string
  mission: string
  patientPortalUrl: string
  faq: { question: string; answer: string }[]
  availableSlots: string
  bookingNote: string
  heroImageAlt: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  bgLightColor: string
  medicalSpecialty: string
  schemaType: string
  jsonLd: Record<string, unknown>
}

export const siteContent: SiteContent = {
  // [DEMO] replace with real practice name if different
  practiceName: 'Juniper Mountain Counseling',

  // [DEMO] replace with real tagline
  tagline: 'Healing Starts Here. You\'re Not Alone.',

  specialty: 'Mental Health',

  patientJourney:
    'Schedule a consultation → Initial clinical evaluation → Personalized treatment plan → Therapy sessions & ongoing support → Telehealth available for your convenience',

  // [DEMO] replace with real address details
  city: 'Bend',
  state: 'Oregon',
  zip: '97701',
  address: '1036 NW Wall St Suite 300',

  // [DEMO] replace with real phone number
  phone: '(541) 555-0643',

  // [DEMO] replace with real email address
  email: 'hello@junipermountaincounseling-demo.com',

  // [DEMO] replace with real website URL
  website: 'https://junipermountaincounseling-demo.com',

  // [DEMO] replace with real physician name and credentials
  physicianName: 'Dr. Samuel M. Bishop',
  physicianTitle: 'PsyD, LPC — Licensed Clinical Psychologist',

  // [DEMO] replace with real years in practice
  physicianYears: '13',

  // [DEMO] replace with real bio
  physicianBio:
    'Dr. Samuel M. Bishop is a licensed clinical psychologist and licensed professional counselor with 13 years of experience helping individuals, couples, and families in the Bend area work through anxiety, depression, trauma, and relationship challenges. He completed his doctorate in clinical psychology at Pepperdine University and his APA-accredited internship at the VA Medical Center, where he developed deep expertise in evidence-based treatments for PTSD, depression, and anxiety. Dr. Bishop is known for creating a therapeutic environment that feels both safe and genuinely productive — where patients feel heard without judgment and leave each session with meaningful tools.',

  // [DEMO] replace with real philosophy statement
  physicianPhilosophy:
    'I believe therapy works best when the relationship feels safe, honest, and collaborative. You bring the courage to show up; I bring the clinical expertise to help you make sense of what you are carrying. Together, we find the path forward.',

  // [DEMO] replace with real education history
  physicianEducation:
    'PsyD, Clinical Psychology — Pepperdine University | APA Internship — VA Medical Center | LPC Licensed in Oregon',

  services: [
    {
      // [DEMO] verify service offerings with physician
      name: 'Individual Therapy',
      description:
        'One-on-one sessions tailored to your unique situation, history, and goals. Whether you are navigating depression, anxiety, a major life transition, or simply feeling stuck, individual therapy offers a private space to explore what is getting in the way and build the skills to move forward.',
      icon: 'user',
    },
    {
      name: 'Couples Counseling',
      description:
        'Therapy for partners navigating communication breakdowns, conflict patterns, infidelity, major transitions, or a desire to grow closer. Dr. Bishop works with couples across all relationship structures to rebuild trust, improve communication, and reconnect.',
      icon: 'heart',
    },
    {
      name: 'Family Therapy',
      description:
        'Structured sessions that bring family members together to address relational dynamics, improve communication, and work through crises affecting the whole family system. Useful during divorce, grief, adolescent struggles, and other family-level challenges.',
      icon: 'users',
    },
    {
      name: 'Psychiatric Evaluation',
      description:
        'Comprehensive mental health evaluations to clarify diagnosis, understand the full picture of what you are experiencing, and inform an appropriate treatment plan. Evaluations can support disability applications, treatment planning, and diagnostic clarity.',
      icon: 'clipboard-list',
    },
    {
      name: 'Medication Management',
      description:
        'Coordinated medication management for patients whose treatment includes psychiatric medication. Dr. Bishop works closely with prescribing providers to ensure your medication plan aligns with your therapy goals and overall treatment.',
      icon: 'activity',
    },
    {
      name: 'Cognitive Behavioral Therapy',
      description:
        'CBT is the most evidence-based psychological treatment for depression, anxiety, OCD, and PTSD. Sessions focus on identifying distorted thought patterns and the behaviors that reinforce them — and replacing them with more flexible, realistic responses.',
      icon: 'brain',
    },
    {
      name: 'EMDR Therapy',
      description:
        'Eye Movement Desensitization and Reprocessing (EMDR) is a highly effective, structured therapy for trauma and PTSD. It helps the brain reprocess distressing memories so they no longer trigger intense emotional and physiological responses.',
      icon: 'eye',
    },
    {
      name: 'Telehealth Sessions',
      description:
        'Secure, HIPAA-compliant video therapy sessions available from anywhere in Oregon. Same quality of care, same skilled therapist — without the commute. Telehealth is available for individual therapy, couples counseling, and follow-up sessions.',
      icon: 'video',
    },
  ],

  conditions: [
    {
      // [DEMO] verify condition list with physician
      name: 'Depression',
      description:
        'Persistent low mood, loss of interest in activities you used to enjoy, fatigue, difficulty concentrating, and feelings of worthlessness or hopelessness. Depression is highly treatable — most people see meaningful improvement with the right combination of therapy and, when appropriate, medication.',
    },
    {
      name: 'Anxiety Disorders',
      description:
        'Generalized anxiety, panic disorder, social anxiety, and specific phobias all respond well to evidence-based treatment. If excessive worry, avoidance, or panic attacks are getting in the way of the life you want to live, help is available.',
    },
    {
      name: 'PTSD',
      description:
        'Intrusive memories, nightmares, hypervigilance, emotional numbing, and avoidance are hallmarks of post-traumatic stress disorder. EMDR and Cognitive Processing Therapy are among the most effective treatments available, and recovery is achievable.',
    },
    {
      name: 'OCD',
      description:
        'Obsessive-Compulsive Disorder involves unwanted intrusive thoughts (obsessions) and repetitive behaviors or mental acts (compulsions) performed to neutralize the distress those thoughts create. ERP — Exposure and Response Prevention — is the gold-standard treatment.',
    },
    {
      name: 'Bipolar Disorder',
      description:
        'Bipolar I and II involve episodes of depression alternating with mania or hypomania. With proper diagnosis, a stable treatment plan, and good psychoeducation, most people with bipolar disorder can lead full, meaningful lives.',
    },
    {
      name: 'ADHD',
      description:
        'Attention-deficit/hyperactivity disorder in adults often looks different than it does in children — chronic disorganization, difficulty with follow-through, emotional dysregulation, and restlessness are common presentations. Evaluation and treatment can be genuinely life-changing.',
    },
    {
      name: 'Eating Disorders',
      description:
        'Anorexia, bulimia, binge eating disorder, and avoidant/restrictive food intake disorder require specialized, compassionate care. Treatment addresses both the behavioral symptoms and the underlying emotional drivers in a non-judgmental environment.',
    },
    {
      name: 'Grief & Loss',
      description:
        'Grief is not a disorder — it is a natural response to loss. But when grief becomes prolonged, complicated, or overwhelming, therapy can provide the support and structure needed to process the loss and find a way to carry it without being crushed by it.',
    },
  ],

  testimonials: [
    {
      // [DEMO] replace with real patient testimonials — HIPAA: use first name + last initial or general descriptors only; obtain written consent
      name: 'Rachel T.',
      text: 'I came to Dr. Bishop during one of the hardest years of my life. She never made me feel like my struggles were too much or too small. I left each session feeling genuinely lighter. The skills I learned changed how I respond to my own anxiety — not just during the hard seasons, but all the time.',
      rating: 5,
    },
    {
      name: 'Marcus D.',
      text: 'I was skeptical about therapy, honestly. But Dr. Bishop made it feel less like being analyzed and more like finally being able to think clearly with someone who truly understood what I was carrying. EMDR helped me in ways I did not think were possible after years of carrying around what I was carrying.',
      rating: 5,
    },
    {
      name: 'A patient from Bend',
      text: 'The telehealth option was what made it possible for me to actually commit to coming consistently. Dr. Bishop brings the same energy and presence through video that I imagine he does in person. I have recommended him to two people I care about and both have thanked me.',
      rating: 5,
    },
  ],

  insurance: [
    // [DEMO] verify accepted insurance plans with billing department before launch
    'Blue Cross Blue Shield',
    'Aetna',
    'Cigna',
    'United Healthcare',
    'Medicare',
    'Medicaid',
    'Select Health',
    'Tricare',
  ],

  // [DEMO] replace with real practice story
  story:
    'Dr. Bishop established his Bend practice after more than a decade working in both VA and community mental health settings, where he witnessed the gap between the quality of care people deserved and what they could realistically access. His goal was to build a practice that felt human — rigorous in its clinical approach, but warm and unhurried in its experience of care.',

  // [DEMO] replace with real mission statement
  mission:
    'To provide evidence-based, stigma-free mental health care that helps every patient in Bend and beyond live with more freedom, more connection, and less suffering.',

  // [DEMO] replace with real patient portal URL
  patientPortalUrl: 'https://junipermountaincounseling-demo.com/portal',

  faq: [
    {
      // [DEMO] review all FAQ answers with physician before publishing
      question: 'What insurance do you accept?',
      answer:
        'We accept Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, Medicare, Medicaid, Select Health, and Tricare. Insurance plans and coverage vary — we strongly recommend calling your insurance company before your first appointment to verify your mental health benefits and confirm that Dr. Bishop is in-network. Our office can also assist with verification. We offer self-pay rates for patients without insurance or who prefer to pay out of pocket.',
    },
    {
      question: 'Do I need a referral to see Dr. Bishop?',
      answer:
        'No referral is required to schedule an appointment with Dr. Bishop. You can contact our office directly to book an initial evaluation. That said, some insurance plans require a referral for mental health services — we recommend checking your specific plan benefits before your appointment to understand your coverage.',
    },
    {
      question: 'What should I bring to my first appointment?',
      answer:
        'For your first appointment, please bring a valid photo ID, your insurance card, completed intake paperwork (which we will send you in advance via our patient portal), and a list of any current medications including dosage. It can also be helpful to bring a brief written note about what is bringing you in — many people find they think more clearly about their concerns when they have had a chance to write them down before the session.',
    },
    {
      question: 'Do you offer telehealth visits?',
      answer:
        'Yes. Dr. Bishop offers secure, HIPAA-compliant telehealth video sessions for patients throughout Oregon. Telehealth is available for individual therapy, couples counseling, and many follow-up appointments. You will need a smartphone, tablet, or computer with a camera and microphone, and a private space where you feel comfortable speaking openly. In-person sessions are also available at our Bend office.',
    },
    {
      question: 'How do I request my medical records?',
      answer:
        'To request your records, please contact our office by phone or email and submit a completed Authorization for Release of Information form. We will process your request in accordance with Oregon state law and HIPAA regulations, typically within 30 days of receiving your signed authorization. There may be a reasonable fee for copying and processing. If you need records urgently, please let us know when you contact us and we will do our best to accommodate the timeline.',
    },
  ],

  // [DEMO] replace with real-time availability from scheduling system
  availableSlots: 'Telehealth appointments available this week',

  // [DEMO] replace with real booking note
  bookingNote:
    'New patients welcome. Most major insurance plans accepted. Telehealth available throughout Oregon.',

  // [DEMO] replace with real hero image alt text matching actual photo
  heroImageAlt:
    'Dr. Samuel M. Bishop, PsyD — Licensed Clinical Psychologist in Bend, Oregon',

  seoTitle: 'Juniper Mountain Counseling | Therapist Bend, OR',

  seoDescription:
    'Licensed psychologist in Bend, OR. Individual therapy, EMDR, CBT, couples counseling & telehealth. Dr. Samuel M. Bishop, PsyD — new patients welcome.',

  // [DEMO] review keyword list with SEO strategy before launch
  seoKeywords:
    'psychologist Bend Oregon, therapist Bend OR, mental health Bend, EMDR therapy Bend, CBT therapist Bend, anxiety treatment Bend, depression therapy Bend, PTSD treatment Bend, couples counseling Bend, telehealth therapist Oregon, Juniper Mountain Counseling',

  primaryColor: '#312e81',
  secondaryColor: '#6366f1',
  accentColor: '#6366f1',
  bgLightColor: '#e0e7ff',

  medicalSpecialty: 'MentalHealth',
  schemaType: 'MedicalClinic',

  jsonLd: {
    '@context': 'https://schema.org',
    '@type': ['MedicalOrganization', 'LocalBusiness', 'MedicalClinic'],
    // [DEMO] update all schema values before launch
    name: 'Juniper Mountain Counseling',
    description:
      'Licensed clinical psychologist in Bend, Oregon. Individual therapy, EMDR, CBT, couples counseling, family therapy, and telehealth sessions throughout Oregon.',
    url: 'https://junipermountaincounseling-demo.com',
    telephone: '(541) 555-0643',
    email: 'hello@junipermountaincounseling-demo.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1036 NW Wall St Suite 300',
      addressLocality: 'Bend',
      addressRegion: 'ID',
      postalCode: '97701',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 43.6150, // [DEMO] replace with verified coordinates
      longitude: -116.2023,
    },
    openingHoursSpecification: [
      // [DEMO] replace with real hours
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '12:00',
      },
    ],
    medicalSpecialty: 'MentalHealth',
    availableService: [
      { '@type': 'MedicalTherapy', name: 'Individual Therapy' },
      { '@type': 'MedicalTherapy', name: 'Couples Counseling' },
      { '@type': 'MedicalTherapy', name: 'Family Therapy' },
      { '@type': 'MedicalTherapy', name: 'Psychiatric Evaluation' },
      { '@type': 'MedicalTherapy', name: 'Medication Management' },
      { '@type': 'MedicalTherapy', name: 'Cognitive Behavioral Therapy' },
      { '@type': 'MedicalTherapy', name: 'EMDR Therapy' },
      { '@type': 'MedicalTherapy', name: 'Telehealth Sessions' },
    ],
    hasMap: 'https://maps.google.com/?q=1036+NW+Wall+St+Suite+300+Bend+OR+97701',
    physician: {
      '@type': ['Physician', 'Person'],
      name: 'Dr. Samuel M. Bishop',
      description:
        'Licensed clinical psychologist and licensed professional counselor with 13 years of experience. PsyD from Pepperdine University. APA internship at VA Medical Center.',
      medicalSpecialty: 'MentalHealth',
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'PsyD',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Pepperdine University',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Licensed Clinical Psychologist',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Oregon Board of Psychology',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Licensed Professional Counselor',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Oregon Health Authority Licensing',
          },
        },
      ],
      worksFor: {
        '@type': 'MedicalOrganization',
        name: 'Bishop Mental Health',
      },
    },
    sameAs: [
      // [DEMO] add real social media and directory profile URLs
      'https://www.psychologytoday.com/', // [DEMO] replace with real Psychology Today profile
    ],
    priceRange: '$$',
    paymentAccepted: 'Insurance, Credit Card, HSA/FSA',
    currenciesAccepted: 'USD',
  },
}
