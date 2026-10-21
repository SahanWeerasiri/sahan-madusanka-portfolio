import { collection, doc, getDocs, serverTimestamp, writeBatch } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Project } from './portfolioData'

export type ImageAsset = string
export type ProjectRecord = Project & { description?: string; images?: ImageAsset[] }
export type Publication = { id: string; title: string; detail: string; href?: string }
export type Experience = { id: string; period: string; title: string; detail: string; place: string; images?: ImageAsset[] }
export type UniversitySection = { id: string; sectionTitle: string; text: string; images?: ImageAsset[] }
export type PortfolioFirestoreData = { projects: ProjectRecord[]; publications: Publication[]; experience: Experience[]; universityLife: UniversitySection[]; cvUrl?: string }

const sampleImageUrl = 'https://drive.google.com/file/d/1APWYQHNRfaJYUeP3P-nyMh7VbBVa9Jhb/view'

function resolveSeedItem<T extends Record<string, unknown>>(item: T): T {
  return item
}

const seedData = {
  projects: [
    { id: 'field-node', title: 'Field Node / LoRa Telemetry', category: 'IoT', summary: 'A solar-aware environmental sensor node for long-range, low-maintenance deployments.', description: 'A complete low-power sensing platform designed for remote environmental telemetry. The system balances solar harvesting, deep sleep firmware, and resilient long-range communication.', images: [sampleImageUrl], metrics: [{ label: 'Range', value: '8.4 km' }, { label: 'Sleep current', value: '11 µA' }], tags: ['STM32', 'LoRaWAN', 'Altium'], githubUrl: '#' },
    { id: 'rf-front-end', title: '2.4 GHz RF Front-End', category: 'Telecom', summary: 'A compact impedance-matched receiver front-end with measured gain stability across temperature.', description: 'A measured RF receiver front-end covering matching, filtering, gain, and thermal stability from schematic through bench validation.', images: [sampleImageUrl], metrics: [{ label: 'Gain', value: '18.6 dB' }, { label: 'Noise figure', value: '2.1 dB' }], tags: ['RF Design', 'VNA', 'KiCad'], githubUrl: '#' },
    { id: 'motor-control', title: 'FOC Motor Controller', category: 'Embedded', summary: 'Real-time field-oriented control platform built around deterministic sensing and control loops.', description: 'A deterministic motor-control platform with synchronized current sensing and a fast closed-loop control path.', images: [], metrics: [{ label: 'Loop rate', value: '20 kHz' }, { label: 'Efficiency', value: '94.2%' }], tags: ['C', 'FreeRTOS', 'STM32'], githubUrl: '#' },
    { id: 'audio-spectrum', title: 'Adaptive Spectrum Monitor', category: 'DSP', summary: 'A streaming FFT pipeline that surfaces interference patterns from noisy field recordings.', description: 'A streaming analysis pipeline for turning noisy field recordings into actionable interference patterns.', images: [sampleImageUrl], metrics: [{ label: 'FFT size', value: '4096' }, { label: 'Latency', value: '4.8 ms' }], tags: ['MATLAB', 'Python', 'DSP'], githubUrl: '#' },
  ],
  publications: [
    { id: 'adaptive-lora', title: 'Adaptive LoRa telemetry in low-power networks', detail: 'Research poster · Connected Systems Lab · 2023', href: 'https://example.com' },
    { id: 'rf-note', title: 'Practical notes on compact RF front-ends', detail: 'Technical note · 2024', href: 'https://example.com' },
  ],
  experience: [{ id: 'current-role', period: '2024—NOW', title: 'Embedded systems engineer', detail: 'Firmware, board bring-up, and connected hardware prototypes.', place: 'Engineering Lab', images: [sampleImageUrl] }, { id: 'lab-role', period: '2023—2024', title: 'Wireless sensing researcher', detail: 'Low-power telemetry experiments and RF measurement.', place: 'Connected Systems Lab', images: [sampleImageUrl] }],
  universityLife: [{ id: 'clubs', sectionTitle: 'Clubs & communities', text: 'Technical clubs, student groups, and communities contributed to.', images: [sampleImageUrl] }, { id: 'leadership', sectionTitle: 'Events & leadership', text: 'Hackathons, workshops, organizing, awards, and campus initiatives.', images: [] }],
  settings: [{ id: 'site', cvUrl: 'https://drive.google.com/drive/u/0/folders/1fZ8qVk6rf1DbvwCHLXKMrezjxmGeHliG' }],
}

const collections = ['projects', 'publications', 'experience', 'universityLife'] as const

export async function fetchPortfolioData(): Promise<PortfolioFirestoreData> {
  try {
    const entries = await Promise.all(collections.map(async (name) => {
      const snapshot = await getDocs(collection(db, name))
      return [name, snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))] as const
    }))
    const settings = await getDocs(collection(db, 'settings'))
    const cv = settings.docs.find((item) => item.id === 'site')?.data().cvUrl
    const data = { ...Object.fromEntries(entries), cvUrl: typeof cv === 'string' ? cv : undefined } as PortfolioFirestoreData

    if (data.projects && data.projects.length > 0) {
      return data
    }
  } catch (error) {
    console.warn('Firestore query failed (falling back to built-in seed data):', error)
  }

  return {
    projects: seedData.projects as ProjectRecord[],
    publications: seedData.publications,
    experience: seedData.experience,
    universityLife: seedData.universityLife,
    cvUrl: seedData.settings[0]?.cvUrl,
  }
}

export async function seedPortfolioData() { const batch = writeBatch(db); for (const [name, items] of Object.entries(seedData)) { const existing = await getDocs(collection(db, name)); if (!existing.empty) continue; for (const item of items) { const resolved = await resolveSeedItem(item); batch.set(doc(collection(db, name), item.id), { ...resolved, createdAt: serverTimestamp() }) } } await batch.commit() }
const contentSeedData = {
  experience: [
    { id: 'current-role', period: '2024—NOW', title: 'Embedded systems engineer', detail: 'Firmware, board bring-up, and connected hardware prototypes.', images: [sampleImageUrl] },
    { id: 'lab-role', period: '2023—2024', title: 'Wireless sensing researcher', detail: 'Low-power telemetry experiments and RF measurement.', images: [sampleImageUrl] },
  ],
  publications: [
    { id: 'adaptive-lora', title: 'Adaptive LoRa telemetry in low-power networks', detail: 'Research poster · Connected Systems Lab · 2023', href: 'https://example.com/adaptive-lora' },
    { id: 'rf-note', title: 'Practical notes on compact RF front-ends', detail: 'Technical note · 2024', href: 'https://example.com/rf-front-end' },
  ],
  universityLife: [
    { id: 'robotics-club', sectionTitle: 'Robotics club', text: 'Led hands-on build sessions, taught embedded fundamentals, and helped teams take prototypes from breadboard to demo day.', images: [sampleImageUrl, sampleImageUrl] },
    { id: 'campus-radio', sectionTitle: 'Campus radio & events', text: 'Produced technical workshops and supported campus radio experiments, connecting communication theory with student life.', images: [sampleImageUrl] },
    { id: 'hackathons', sectionTitle: 'Hackathons & leadership', text: 'Organized build nights, mentored interdisciplinary teams, and presented hardware projects at university showcases.', images: [] },
  ],
  settings: [{ id: 'site', cvUrl: 'https://drive.google.com/drive/u/0/folders/1fZ8qVk6rf1DbvwCHLXKMrezjxmGeHliG' }],
}

export async function seedPortfolioContentData() { const batch = writeBatch(db); for (const [name, items] of Object.entries(contentSeedData)) { for (const item of items) { const resolved = await resolveSeedItem(item); batch.set(doc(collection(db, name), item.id), { ...resolved, updatedAt: serverTimestamp() }, { merge: true }) } } await batch.commit() }
export async function seedPortfolioMediaData() { const batch = writeBatch(db); for (const [name, items] of Object.entries(seedData)) { const existing = await getDocs(collection(db, name)); for (const item of items) { const resolved = await resolveSeedItem(item); const ref = doc(collection(db, name), item.id); if (existing.docs.some((entry) => entry.id === item.id)) batch.set(ref, { ...resolved, updatedAt: serverTimestamp() }, { merge: true }); else batch.set(ref, { ...resolved, createdAt: serverTimestamp() }) } } await batch.commit() }
export function normalizeImageSrc(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const image = value.trim()
  if (!/^https?:\/\//i.test(image)) return null

  // Keep direct image URLs, including expiring LinkedIn media URLs, unchanged.
  // Extract Google Drive File ID (matches /file/d/ID or id=ID)
  const driveMatch =
    image.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    image.match(/\/thumbnail\?id=([a-zA-Z0-9_-]+)/) ||
    image.match(/[?&]id=([a-zA-Z0-9_-]+)/)

  if (driveMatch) {
    // Drive's thumbnail endpoint renders public files as regular image responses.
    return `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1600`
  }

  return image
}

export const isDataImage = (value: unknown): value is string => normalizeImageSrc(value) !== null

export const emptyPortfolioData: PortfolioFirestoreData = { projects: [], publications: [], experience: [], universityLife: [] }
