import { collection, deleteField, doc, getDocs, serverTimestamp, writeBatch } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { projectCategories, type ProjectCategory, type Project } from './portfolioData'

export type ImageAsset = string
export type ProjectRecord = Project & { description?: string; images?: ImageAsset[]; order?: number }
export type Publication = {
  id: string
  title: string
  detail: string
  href?: string
  thumbnail?: string
  summary?: string
  venue?: string
  readTime?: string
  order?: number
}
export type Experience = { id: string; period: string; title: string; detail: string; place: string; images?: ImageAsset[] }
export type UniversitySection = { id: string; sectionTitle: string; text: string; images?: ImageAsset[] }
export type PortfolioFirestoreData = { projects: ProjectRecord[]; publications: Publication[]; experience: Experience[]; universityLife: UniversitySection[]; cvUrl?: string }

const collections = ['projects', 'publications', 'experience', 'universityLife'] as const

export const projectCategoryAssignments: Record<string, ProjectCategory[]> = {
  'field-node': ['PCB Designing', 'Circuit Designing'],
  'rf-front-end': ['PCB Designing', 'Circuit Designing'],
  'motor-control': ['Circuit Designing', 'Robotics'],
  'audio-spectrum': ['BioSignal Processing'],
  'smart-holter-monitor': ['Medical Instrumentation', 'Wearables', 'BioSignal Processing', 'PCB Designing', 'Circuit Designing', 'Human Computer Interaction (HCI)'],
  'chopper-instrumentation-amplifier': ['Circuit Designing', 'PCB Designing', 'Medical Instrumentation', 'BioSignal Processing'],
  'zynq-high-speed-pcb': ['PCB Designing', 'FPGA', 'Circuit Designing'],
  'industrial-autonomous-mobile-robot': ['Robotics', 'Circuit Designing'],
  'analog-ecg-monitor': ['Medical Instrumentation', 'Circuit Designing', 'BioSignal Processing'],
  'autonomous-maze-robot': ['Robotics', 'Circuit Designing'],
  'emg-imu-biofeedback': ['Medical Instrumentation', 'Human Computer Interaction (HCI)', 'Wearables', 'BioSignal Processing', 'PCB Designing', 'Circuit Designing'],
}
export async function fetchPortfolioData(): Promise<PortfolioFirestoreData> {
  try {
    const entries = await Promise.all(collections.map(async (name) => {
      const snapshot = await getDocs(collection(db, name))
      return [name, snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))] as const
    }))
    const settings = await getDocs(collection(db, 'settings'))
    const cv = settings.docs.find((item) => item.id === 'site')?.data().cvUrl
    const data = Object.fromEntries(entries) as unknown as Pick<PortfolioFirestoreData, typeof collections[number]>
    data.projects = data.projects.map((project) => {
      const storedCategories = Array.isArray(project.categories)
        ? project.categories.filter((category): category is ProjectCategory => projectCategories.includes(category))
        : []
      return {
        ...project,
        categories: storedCategories.length ? storedCategories : projectCategoryAssignments[project.id] ?? [],
      }
    }).sort((left, right) => (left.order ?? Number.MAX_SAFE_INTEGER) - (right.order ?? Number.MAX_SAFE_INTEGER))

    const seedPubMap = new Map(cvPortfolioSeed.publications.map((p) => [p.id, p]))
    const existingPubIds = new Set(data.publications.map((p) => p.id))
    for (const pub of cvPortfolioSeed.publications) {
      if (!existingPubIds.has(pub.id)) {
        data.publications.push(pub)
      }
    }
    data.publications = data.publications.map((pub) => {
      const seedPub = seedPubMap.get(pub.id)
      return {
        ...seedPub,
        ...pub,
        thumbnail: pub.thumbnail || seedPub?.thumbnail,
        summary: pub.summary || seedPub?.summary,
        venue: pub.venue || seedPub?.venue,
        readTime: pub.readTime || seedPub?.readTime,
        order: pub.order ?? seedPub?.order,
      }
    }).sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

    if (data.projects && data.projects.length > 0) {
      return { ...data, cvUrl: typeof cv === 'string' ? cv : undefined }
    }
  } catch (error) {
    console.warn('Firestore query failed (falling back to built-in CV seed data):', error)
  }

  return {
    projects: cvPortfolioSeed.projects as ProjectRecord[],
    publications: cvPortfolioSeed.publications,
    experience: contentSeedData.experience,
    universityLife: cvPortfolioSeed.universityLife,
    cvUrl: cvPortfolioSeed.settings[0]?.cvUrl,
  }
}

export async function updateProjectCategories() {
  const snapshot = await getDocs(collection(db, 'projects'))
  const matchingProjects = snapshot.docs.filter((project) => projectCategoryAssignments[project.id])

  if (matchingProjects.length === 0) {
    throw new Error('No matching portfolio projects were found in Firestore.')
  }

  const batch = writeBatch(db)
  for (const project of matchingProjects) {
    batch.update(project.ref, {
      categories: projectCategoryAssignments[project.id],
      category: deleteField(),
      updatedAt: serverTimestamp(),
    })
  }

  await batch.commit()
  return matchingProjects.length
}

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
  experience: [{ id: 'current-role', period: '2024—NOW', title: 'Embedded systems engineer', place: 'Engineering Lab', detail: 'Firmware, board bring-up, and connected hardware prototypes.', images: [sampleImageUrl] }, { id: 'lab-role', period: '2023—2024', title: 'Wireless sensing researcher', place: 'Connected Systems Lab', detail: 'Low-power telemetry experiments and RF measurement.', images: [sampleImageUrl] }],
  universityLife: [{ id: 'clubs', sectionTitle: 'Clubs & communities', text: 'Technical clubs, student groups, and communities contributed to.', images: [sampleImageUrl] }, { id: 'leadership', sectionTitle: 'Events & leadership', text: 'Hackathons, workshops, organizing, awards, and campus initiatives.', images: [] }],
  settings: [{ id: 'site', cvUrl: 'https://drive.google.com/drive/u/0/folders/1fZ8qVk6rf1DbvwCHLXKMrezjxmGeHliG' }],
}

export async function seedPortfolioData() { const batch = writeBatch(db); for (const [name, items] of Object.entries(seedData)) { const existing = await getDocs(collection(db, name)); if (!existing.empty) continue; for (const item of items) { const resolved = await resolveSeedItem(item); batch.set(doc(collection(db, name), item.id), { ...resolved, createdAt: serverTimestamp() }) } } await batch.commit() }
const contentSeedData = {
  experience: [
    { id: 'current-role', period: '2024—NOW', title: 'Embedded systems engineer', place: 'Engineering Lab', detail: 'Firmware, board bring-up, and connected hardware prototypes.', images: [sampleImageUrl] },
    { id: 'lab-role', period: '2023—2024', title: 'Wireless sensing researcher', place: 'Connected Systems Lab', detail: 'Low-power telemetry experiments and RF measurement.', images: [sampleImageUrl] },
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
    // lh3.googleusercontent.com/d/ID=w1600 directly returns the image without 302 redirects
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}=w1600`
  }

  return image
}

export const isDataImage = (value: unknown): value is string => normalizeImageSrc(value) !== null

const cvPortfolioSeed = {
  projects: [
    { id: 'smart-holter-monitor', order: 1, title: 'Smart Holter Monitor', categories: projectCategoryAssignments['smart-holter-monitor'], summary: 'A wearable five-lead ECG system for continuous monitoring, cloud reporting, and cardiac anomaly detection.', description: '2025 · Five-lead ECG (ADS1293) · ECG anomaly detection · FreeRTOS · IoT. Developed a Holter system using the medical-grade ADS1293 ECG analog front end to record and securely send ECG data to the cloud. Designed a four-layer mixed-signal PCB with a ground layer, accurate trace widths, and medical-grade components for reliable signal quality. Built automatic reports and a mobile/web app for real-time ECG review and patient history. Developed an LSTM-based machine-learning model to detect cardiac anomalies.', metrics: [{ label: 'ECG leads', value: '5' }, { label: 'PCB', value: '4-layer mixed signal' }], tags: ['ADS1293', 'ECG', 'LSTM', 'FreeRTOS', 'IoT'], images: [sampleImageUrl] },
    { id: 'chopper-instrumentation-amplifier', order: 2, title: 'Chopper-Stabilized Instrumentation Amplifier', categories: projectCategoryAssignments['chopper-instrumentation-amplifier'], summary: 'A mixed-signal chopper amplifier design focused on low noise and clean analog signal paths.', description: '2026 · Analog circuit design · Mixed-signal PCB design · Noise reduction. Designed a four-layer mixed-signal PCB for a chopper-based instrumentation amplifier using TMUX1111 analog switches and TLV9064 operational amplifiers. Integrated ESP32-WROOM-32 GPIO clock generation with dedicated ground planes, via stitching, and local decoupling for improved signal integrity. Focused on minimizing switching noise, clock feedthrough, and parasitic coupling in sensitive analog signal paths.', metrics: [{ label: 'PCB', value: '4-layer' }, { label: 'Focus', value: 'Noise reduction' }], tags: ['Analog Design', 'Mixed-Signal PCB', 'ESP32', 'TMUX1111', 'TLV9064'], images: [sampleImageUrl] },
    { id: 'zynq-high-speed-pcb', order: 3, title: 'Zynq-7000 High-Speed PCB', categories: projectCategoryAssignments['zynq-high-speed-pcb'], summary: 'Ongoing multilayer board design integrating a Zynq SoC, DDR3 memory, and Gigabit Ethernet.', description: 'Ongoing · High-speed PCB design · DDR3 memory interface · Signal integrity. Designing a multilayer PCB schematic and layout for a Xilinx Zynq-7000 SoC (XC7Z007S), integrating DDR3 memory and Gigabit Ethernet. Working on component integration and high-speed interfaces involving DDR3, an RTL8211F Ethernet PHY, and RJ45 magnetics. Focusing on PCB stack-up planning, power distribution, decoupling, grounding, and signal-integrity considerations for high-speed digital interfaces.', metrics: [{ label: 'SoC', value: 'XC7Z007S' }, { label: 'Interfaces', value: 'DDR3 · Gigabit Ethernet' }], tags: ['Zynq-7000', 'DDR3', 'Ethernet', 'High-Speed PCB', 'Signal Integrity'], images: [sampleImageUrl] },
    { id: 'industrial-autonomous-mobile-robot', order: 5, title: 'Industrial Autonomous Mobile Robot', categories: projectCategoryAssignments['industrial-autonomous-mobile-robot'], summary: 'An autonomous mobile robot combining LiDAR, IMU, SLAM, and custom mechanical design.', description: '2025 · LiDAR · SLAM · NVIDIA Jetson Nano · IMU · Molding design (SolidWorks). Developed an autonomous mobile robot integrating LiDAR sensors, an IMU, and closed-loop stepper motors, using SLAM for real-time navigation and obstacle avoidance. Engineered hardware control through an MCU and NVIDIA Jetson Nano, and designed custom mechanical components using SolidWorks. The robot can be extended into a medical service platform for autonomous hospital navigation and medicine delivery.', metrics: [{ label: 'Navigation', value: 'LiDAR + SLAM' }, { label: 'Compute', value: 'NVIDIA Jetson Nano' }], tags: ['LiDAR', 'SLAM', 'Jetson Nano', 'IMU', 'SolidWorks'], images: [sampleImageUrl] },
    { id: 'analog-ecg-monitor', order: 6, title: 'Analog ECG Monitor', categories: projectCategoryAssignments['analog-ecg-monitor'], summary: 'A fully analog ECG signal chain with high CMRR, active noise reduction, and carefully designed filters.', description: '2024 · Circuit design · Higher-order filter design · Biosignal processing · FFT. Built a fully analog circuit to process ECG signals acquired through wet electrodes. Used a TL072CP op amp for high common-mode rejection ratio (CMRR). A right-leg-drive circuit further reduces common-mode noise by feeding an inverted signal back into the body. Signal filtering uses a 0.15 Hz high-pass filter, a 164 Hz Bessel low-pass filter, and 50/60 Hz notch filters.', metrics: [{ label: 'High-pass', value: '0.15 Hz' }, { label: 'Low-pass', value: '164 Hz Bessel' }], tags: ['ECG', 'Analog Circuit Design', 'Biosignal Processing', 'FFT', 'TL072CP'], images: [sampleImageUrl] },
    { id: 'autonomous-maze-robot', order: 4, title: 'Autonomous Maze-Solving Robot', categories: projectCategoryAssignments['autonomous-maze-robot'], summary: 'An ESP32 robot using time-of-flight sensing, PID control, and flood-fill path planning.', description: '2024 · ESP-NOW · Time-of-flight sensors · PID · N20 motors · IMU · Flood-fill algorithm. Built an autonomous maze-solving robot using an ESP32, ToF sensors, N20 motors, and motor drivers. Soldered components onto stacked dot boards to keep the prototype compact. Developed practical skills in programming, motor control, sensor integration, and motion planning.', metrics: [{ label: 'Navigation', value: 'Flood fill' }, { label: 'Sensing', value: 'Time-of-flight' }], tags: ['ESP32', 'ToF', 'PID', 'N20 Motors', 'IMU', 'Flood Fill'], images: [sampleImageUrl] },
    { id: 'emg-imu-biofeedback', order: 7, title: 'EMG & IMU-Informed Biofeedback', categories: projectCategoryAssignments['emg-imu-biofeedback'], summary: 'Final-year wearable system to assess exercise quality and provide real-time vibrotactile feedback.', description: '2026–2027 · Wearable · HCI · STM32H7 · Six-layer mixed-signal PCB · ADS1299 · Haptic motors. Developing a closed-loop wearable biofeedback system to improve exercise quality, using EMG and IMU sensors to assess push-ups and squats. Developing embedded hardware around an STM32H745, ADS1299 biopotential IC, and BLE-based sensor-data acquisition and feedback. Machine-learning models classify exercise quality, while DRV2605L haptic drivers and linear resonant actuators provide vibrotactile feedback.', metrics: [{ label: 'Sensing', value: 'EMG + IMU' }, { label: 'Feedback', value: 'Vibrotactile' }], tags: ['STM32H745', 'ADS1299', 'BLE', 'HCI', 'DRV2605L', 'Wearables'], images: [sampleImageUrl] },
  ],
  publications: [
    {
      id: 'chopper-stabilized-amplifier-pcb',
      order: 1,
      title: 'Designing a Chopper-Stabilized Instrumentation Amplifier PCB',
      detail: 'Circuit architecture, Output waveforms and four-layer PCB implementation.',
      summary: 'Measuring very small DC signals is challenging because electronic amplifiers introduce unwanted errors and noise like input offset voltage and temperature drift. A deep dive into chopper stabilization and 4-layer layout.',
      thumbnail: '/blog-thumb-1.png',
      href: 'https://medium.com/@SPSMadusanka/e282cb8994ae',
      venue: 'Medium',
      readTime: '3 min read',
    },
    {
      id: 'inbite-chi-2026',
      order: 2,
      title: 'InBite: Towards Designing Real-time Configurable Auditory Dining Experience for Each Bite',
      detail: 'Wang, H., Wu, Y., Madusanka, S. P. S., Fang, Z., Zheng, Y., Luo, H., Deng, J., Elvitigala, D. S., & Mueller, F. ACM CHI 2026. DOI: 10.1145/3772363.3799269',
      href: 'https://doi.org/10.1145/3772363.3799269',
      venue: 'ACM CHI 2026',
    },
    {
      id: 'wizard-of-taste-chi-2026',
      order: 3,
      title: 'The Wizard of Taste: Demonstrating Multisensory Eating with Electrical Taste and Bone-conduction Auditory Seasoning',
      detail: 'Fang, Z., Wang, H., Warushavithana, N. D., Madusanka, S. P. S., et al. CHI EA 2026. DOI: 10.1145/3772363.3799379',
      href: 'https://doi.org/10.1145/3772363.3799379',
      venue: 'CHI EA 2026',
    },
  ],
  universityLife: [
    { id: 'uom-education', sectionTitle: 'Biomedical Engineering at University of Moratuwa', text: 'B.Sc. (Hons) in Biomedical Engineering, Department of Electronic and Telecommunication Engineering, University of Moratuwa, Sri Lanka. 2023–present; final semester, CGPA 3.70.' },
    { id: 'ieee-embs-leadership', sectionTitle: 'IEEE EMBS & student leadership', text: 'Assistant Web Master, IEEE Engineering in Medicine and Biology Society (EMBS), University of Moratuwa Branch, 2024/25.' },
    { id: 'swimming-achievements', sectionTitle: 'Swimming & university colors', text: 'Inter-University Swimming Championship team champion in 2024, 2025, and 2026. Awarded university colors in 2024 and 2025 in recognition of individual swimming performance.' },
    { id: 'robotics-awards', sectionTitle: 'Robotics competitions', text: 'Champion, Sri Lanka IoT Challenge 2025 with the smart IoT Holter Monitor. First runner-up, SLIIT Robofest 2024 and IESL Robogames Sri Lanka 2024. First runner-up, IEEE MicroMaze Competition 2024 with a national-level autonomous maze-solving robot.' },
    { id: 'chi-2026-recognition', sectionTitle: 'CHI 2026 recognition', text: 'Popular Choice Honorable Mention at ACM CHI 2026 for the interactive demo “The Wizard of Taste,” presented in Barcelona, Spain.' },
    { id: 'school-education', sectionTitle: 'Sri Sumangala College, Panadura', text: 'G.C.E. Advanced Level, Physical Science, 2021: 3 A grades, Z-score 2.4156; district rank 11 and island rank 243 among approximately 31,000 candidates. Recognized as Best Academic Performer in the Science Section in 2020 and 2021.' },
    { id: 'technical-interests', sectionTitle: 'Technical interests & skills', text: 'Interests: high-speed, RF, and mixed-signal PCB design; circuit design; medical instrumentation and wearables; HCI; ASIC/FPGA design; robotics; biosignal processing and medical imaging. Tools and languages include Python, C/C++, SystemVerilog, MATLAB, STM32, FPGA, nRF, ESP32, Altium, STM32CubeIDE, Proteus, LTspice, SolidWorks, Ansys, Linux, NumPy, and LaTeX.' },
    { id: 'courses-certifications', sectionTitle: 'Coursework & certifications', text: 'Selected coursework: Embedded Systems, Medical Electronics & Instrumentation, Data Structures and Algorithms, Signals & Systems, Analog Circuit Design, Bio Signal Processing, and Anatomy & Physiology for Engineers. Certifications: Introduction to Generative AI (Google); Supervised Machine Learning: Regression and Classification; Foundations of Healthcare Systems Engineering.' },
  ],
  settings: [{ id: 'site', cvUrl: 'https://drive.google.com/drive/u/0/folders/1fZ8qVk6rf1DbvwCHLXKMrezjxmGeHliG' }],
}

const oldSampleIds: Record<string, string[]> = {
  projects: ['field-node', 'rf-front-end', 'motor-control', 'audio-spectrum'],
  publications: ['adaptive-lora', 'rf-note'],
  universityLife: ['clubs', 'leadership', 'robotics-club', 'campus-radio', 'hackathons'],
}

export async function uploadCvPortfolioData() {
  const batch = writeBatch(db)
  for (const [name, ids] of Object.entries(oldSampleIds)) {
    for (const id of ids) batch.delete(doc(db, name, id))
  }
  for (const [name, items] of Object.entries(cvPortfolioSeed)) {
    for (const item of items) {
      const { id, ...data } = item
      batch.set(doc(db, name, id), { ...data, updatedAt: serverTimestamp() }, { merge: true })
    }
  }
  await batch.commit()
}

export const emptyPortfolioData: PortfolioFirestoreData = { projects: [], publications: [], experience: [], universityLife: [] }
