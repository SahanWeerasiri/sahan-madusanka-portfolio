export const projectCategories = ['PCB Designing', 'Circuit Designing', 'Medical Instrumentation', 'Human Computer Interaction (HCI)', 'FPGA', 'Wearables', 'Robotics', 'BioSignal Processing', "Antenna Designing"] as const
export type ProjectCategory = (typeof projectCategories)[number]

export interface Project {
  id: string
  title: string
  category?: string
  categories?: ProjectCategory[]
  summary: string
  metrics: { label: string; value: string }[]
  tags: string[]
  modelUrl?: string
  schematicUrl?: string
  githubUrl?: string
}

export interface MeshBinding {
  [meshId: string]: { label: string; specs: string; description: string }
}

export const siteConfig = {
  name: 'Sahan Madusanka',
  role: 'Electronic & Telecommunication Engineer',
  specialization: 'Embedded Systems & RF Engineering',
  affiliation: 'B.Tech Electronics & Telecommunication · 2024',
  intro: 'Electronic Engineer specializing in Biomedical Engineering and Embedded Systems, with hands-on experience in Analog/Digital electronics, High-Speed/Mixed-Signal PCB design, Firmware Development, and Wearable Medical Devices, and Human-Computer Interaction (HCI) backed by practical knowledge in IC and VLSI design.',
  email: 'smadusankaeng2002@gmail.com',
  phone: '+94 74 259 5146',
  links: { linkedin: 'https://www.linkedin.com/in/sahan-madusanka-64347223a/', github: 'https://github.com/Madusanka20', resume: '#resume' },
  availability: 'Let\'s talk',
}

export const meshBindings: MeshBinding = {
  MCU: { label: 'STM32H743 MCU', specs: '480 MHz · 2 MB Flash · 1 MB RAM', description: 'The compute core orchestrating acquisition, filtering, telemetry, and power states.' },
  ANTENNA: { label: '915 MHz Antenna', specs: '2.15 dBi · λ/4 monopole', description: 'Matched quarter-wave radiator tuned for the long-range telemetry link.' },
  SENSOR: { label: 'Environmental Sensor', specs: 'I²C · ±0.5°C accuracy', description: 'Low-power sensing stage for temperature, humidity, and pressure.' },
}

export const modelConfig = {
  heroModelUrl: '/models/sahan_madusanka_biomed.glb',
  inspectorModelUrl: '/models/bm1.glb',
  immersiveKeyEnv: 'KFSN-SJRT-W8UC-VTCX',
}

export const categories = ['All', ...projectCategories] as const
export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Publications', href: '#publications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education & Skills', href: '#education' },
  { label: 'CV', href: '#cv' },
]

export const meshIds = Object.keys(meshBindings)
export const defaultMeshId = meshIds[0]
export const getMeshBinding = (id: string) => meshBindings[id] ?? meshBindings[defaultMeshId]

export const modelViewerProps = { autoRotate: true, bloom: true, ssao: true, toneMapping: 'ACESFilmic' as const, hoverHighlight: true }

export const config = { site: siteConfig, model: modelConfig, categories, navItems, modelViewerProps }
export default config
