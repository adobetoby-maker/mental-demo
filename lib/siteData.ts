// [DEMO] This file contains placeholder data for Juniper Mountain Counseling.
// Replace all [DEMO] tagged items with real practice information before launch.

export const PRACTICE_NAME = 'Juniper Mountain Counseling'

export const PRACTICE_PHONE = '(541) 555-0643'

export const PRACTICE_ADDRESS = '1036 NW Wall St Suite 300'

export const PRACTICE_CITY = 'Bend, OR 97701'

export const URGENCY = 'New Patients Welcome — Telehealth Available'

export interface PhysicianData {
  name: string
  credentials: string
  role: string
  experience: string
  education: string
  hospital: string
  bio: string
  philosophy: string
}

export const PHYSICIAN: PhysicianData = {
  name: 'Dr. Samuel M. Bishop',
  credentials: 'PsyD, LPC',
  role: 'Licensed Clinical Psychologist',
  experience: '13',
  education: 'Pepperdine University PsyD; VA Medical Center Psychology Internship',
  hospital: 'Telehealth & In-Person | Insurance Accepted',
  // [DEMO] replace with real physician bio
  bio: 'Dr. Samuel M. Bishop is a licensed clinical psychologist and licensed professional counselor with 13 years of experience helping individuals, couples, and families in the Bend area navigate anxiety, depression, trauma, and relationship challenges. After completing his doctorate at Pepperdine University, he trained at the VA Medical Center before establishing his private practice in Bend, Oregon. Dr. Bishop brings warmth, evidence-based expertise, and genuine compassion to every session.',
  // [DEMO] replace with real philosophy statement
  philosophy: 'I believe therapy works best when the therapeutic relationship feels safe, honest, and collaborative. My role is not to fix you — because you are not broken. My role is to walk alongside you, help you make sense of your experience, and build the skills and insight that allow you to move forward with more freedom and less pain.',
}

export const SERVICES: string[] = [
  'Individual Therapy',
  'Couples Counseling',
  'Family Therapy',
  'Psychiatric Evaluation',
  'Medication Management',
  'Cognitive Behavioral Therapy',
  'EMDR Therapy',
  'Telehealth Sessions',
]

export const CONDITIONS: string[] = [
  'Depression',
  'Anxiety Disorders',
  'PTSD',
  'OCD',
  'Bipolar Disorder',
  'ADHD',
  'Eating Disorders',
  'Grief & Loss',
]

export const INSURANCE_ACCEPTED: string[] = [
  'Blue Cross Blue Shield',
  'Aetna',
  'Cigna',
  'United Healthcare',
  'Medicare',
  'Medicaid',
  'Select Health',
  'Tricare',
]
