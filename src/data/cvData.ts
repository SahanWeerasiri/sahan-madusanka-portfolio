import { projectCategories, type ProjectCategory } from './portfolioData'

export interface ProjectItem {
  id: string
  title: string
  year: string
  subtitle: string
  categories: ProjectCategory[]
  description: string[]
  metrics: { label: string; value: string }[]
  tags: string[]
  images?: string[]
  imageCaptions?: Record<string, string>
  githubUrl?: string
  firmwareUrl?: string
  articleUrl?: string
  paperUrl?: string
  canvaUrl?: string
  videoUrl?: string
  order: number
}

export interface BlogItem {
  id: string
  title: string
  detail: string
  venue: string
  href: string
  thumbnail?: string
  summary?: string
  readTime?: string
  badge?: string
  order: number
}

export interface PublicationItem {
  id: string
  title: string
  detail: string
  venue?: string
  href?: string
  thumbnail?: string
  summary?: string
  readTime?: string
  badge?: string
  order: number
}

export interface ExperienceItem {
  id: string
  period: string[]
  title: string
  place?: string
  detail: string
  images: string[]
  imageFit?: 'cover' | 'contain'
}

export interface EducationItem {
  id: string
  institution: string
  degree: string
  period: string
  location: string
  status?: string
  highlights: string[]
}

export interface RecognitionItem {
  id: string
  title: string
  subtitle: string
  event: string
  year: string
  description: string
  badge: string
  image?: string
  link?: string
}

export interface CompetitionItem {
  id: string
  title: string
  subtitle: string
  organizer: string
  year: string
  description?: string
  award: string
  image?: string
  link?: string
  githubUrl?: string
}

export interface AthleticItem {
  id: string
  title: string
  organization: string
  period: string
  description: string
  badge: string
  image?: string
}

export interface LeadershipItem {
  id: string
  role: string
  organization: string
  chapter: string
  period: string
  description: string
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  description: string
  link?: string
}

export interface ReferenceItem {
  id: string
  name: string
  qualifications?: string
  title: string
  department: string
  institution: string
  location: string
  email: string
}

export const cvProfile = {
  name: 'Sahan Madusanka',
  title: 'Electronic Engineer',
  specialization: 'Biomedical Engineering & Embedded Systems',
  email: 'smadusankaeng2002@gmail.com',
  phone: '+94 74 259 5146',
  location: 'Colombo , SriLanka',
  linkedin: 'https://www.linkedin.com/in/sahan-madusanka-64347223a/',
  linkedinHandle: 'Sahan Madusanka',
  github: 'https://github.com/Madusanka20',
  githubHandle: 'Madusanka20',
  googleScholar: 'https://scholar.google.com/citations?user=ER6lL2QAAAAJ&hl=en',
  cvUrl: '/CV_Sahan_Madusanka.pdf',
  summary:
    'Electronic Engineer specializing in Embedded Systems and Biomedical Engineering , with hands on experience in analog / digital electronics, high speed , RF and mixed signal PCB design and Bring-up, firmware development, wearable devices, and FPGA based digital hardware design. Also strong interest in Human-Computer Interaction (HCI), particularly at the intersection of electronics and human centered technology, with project experience in interactive wearables, haptic systems, and biofeedback devices.'
}

export const cvEducation: EducationItem[] = [
  {
    id: 'uom-biomedical',
    institution: 'University Of Moratuwa - Sri Lanka',
    degree: 'B.Sc. (Hons) in Electronic and telecommunication Engineering (Electronic and Biomedical Engineering)',
    period: '2023 - Present',
    location: 'Moratuwa, Sri Lanka',
    status: 'Undergraduate (Final Semester ) CGPA : 3.68 (Provisional)',
    highlights: [
      'Awarded colors in recognition of excellence in individual swimming performance.',
      'IEEE Engineering in Medicine and Biology Society (EMBS) University Of Moratuwa Branch - Assistant Web Master Year 24/25',
      'Electronic Club Member (2023-2027)'
    ],
  },
  {
    id: 'sri-sumangala-college',
    institution: 'Sri Sumangala College',
    degree: 'G.C.E Advanced Level Examination 2021 (Physical Science: Combined Mathematics, Physics , Chemistry)',
    period: '2008 - 2021',
    location: 'Panadura , Sri Lanka',
    status: '3A’s · Z-Score : 2.4156 · District Rank: 11 / Island Rank : 243 out of 51000 candidates',
    highlights: [
      'Passed with 3A’s in Combined Mathematics, Physics, and Chemistry.',
      'Z-Score : 2.4156 | District Rank: 11 / Island Rank : 243 out of 51,000 candidates.',
      'Recognized as Best academic Performer in 2020 & 2021 in Science Section.',
    ],
  },
]

export const cvExperience: ExperienceItem[] = [
  // {
  //   id: 'uom-undergraduate-experience',
  //   period: '2023 - Present',
  //   title: 'Undergraduate, Department of Electronic and Telecommunication Engineering',
  //   place: 'University of Moratuwa, Sri Lanka',
  //   detail:
  //     'Electronic and Telecommunication Engineering undergraduate at the University of Moratuwa, Sri Lanka, specialising in Electronics and Biomedical Engineering.',
  //   images: [],
  // },
  {
    id: 'hardware-pcb-experience',
    period: ['3 Years'],
    title: '3 years of experience in electronics hardware design, PCB development.',
    detail:
      '3 years of hands-on experience in electronics hardware design and PCB development, including schematic design, component selection, multilayer PCB layout, prototyping and debugging. Practical experience with Altium Designer for mixed signal/high-speed PCB design, layer stack organization, trace length matching, DRC and DFM. Knowledge of analog and digital electronics, RF fundamentals, antenna theory, microcontroller based hardware and power management. Experienced in PCB assembly, SMD soldering, board bring-up and embedded hardware-firmware integration using laboratory instruments such as oscilloscopes, multimeters and logic analyzers, etc.',
    images: [
      '/images/experience/handson/WhatsApp%20Image%202026-12-27%20at%2011.59.48.jpeg',
      '/images/experience/handson/WhatsApp%20Image%202026-12-27%20at%2012.04.18.jpeg',
      '/images/experience/handson/WhatsApp%20Image%202026-12-27%20at%2012.03.05.jpeg',
    ],
    imageFit: 'contain',
  },
  {
    id: 'monash-research-assistant',
    period: ['November 2025 – June 2026 | On-site Researcher', 'June 2026 – Present | Remote Research Collaborator'],
    title: 'Onsite Research Assistant',
    place: 'Exertion Games Lab, Monash University, Clayton, VIC, Australia.',
    detail:
      'Conducted interdisciplinary research at the Exertion Games Lab, Monash University, exploring the intersection of Human-Computer Interaction (HCI), human factors, wearable technology, and portable health devices. Contributed to interactive hardware research and prototyping, gaining hands on experience in multilayer PCB design, DFM, embedded firmware and hardware debugging, SMD soldering, 3D modelling, and rapid prototyping. Also gained research and academic writing experience through contributions to CHI 2026 publications. Mentored by Associate Professor Dr. Don Samitha Elvitigala, Professor Florian “Floyd” Mueller, Associate Professor Phoebe Toups Dugas, and Mr.Hongyue Wang.',
    images: [
      '/images/experience/monash/monash-1.jpg',
      '/images/experience/monash/monash-2.jpg',
      '/images/experience/monash/monash-3.jpg',
      '/images/experience/monash/monash-4.jpg',
    ],
  },
]

export const cvProjects: ProjectItem[] = [
  {
    id: 'emg-imu-biofeedback',
    title: 'EMG and IMU-Informed Closed-Loop Biofeedback for Exercise Quality Improvement (Final Year Project)',
    year: 'Ongoing',
    subtitle: 'Wearable | HCI | STM32H7 | 6 Layer Mixed Signal PCB | ADS1299 | Haptic Mortors',
    categories: [
      'Medical Instrumentation',
      'Human Computer Interaction (HCI)',
      'Wearables',
      'BioSignal Processing',
      'PCB Designing',
      'Circuit Designing',
    ],
    description: [
      'Developing a wearable biofeedback system integrating EMG and IMU sensors to assess exercise quality during push ups and squats.',
      'Embedded hardware around the STM32H745 , ADS1299 biopotential IC, and BLE-based communication for sensor data acquisition and feedback.',
      'Machine-learning models for exercise quality classification, with vibrotactile feedback using DRV2605L haptic drivers and linear resonant actuators (LRAs).',
    ],
    metrics: [
      { label: 'Compute Core', value: 'STM32H745 MCU' },
      { label: 'Biopotential', value: 'ADS1299 AFE' },
      { label: 'PCB', value: '6-Layer Mixed-Signal' },
      { label: 'Haptics', value: 'DRV2605L + LRAs' },
    ],
    tags: ['STM32H745', 'ADS1299', 'BLE', 'HCI', 'DRV2605L', '6-Layer PCB', 'Wearables'],
    // canvaUrl: 'https://canva.link/h1td35nkyhusalb',
    order: 1,
    images: [
      '/images/projects/final/img3.jpeg',
      '/images/projects/final/img1.jpeg',
      '/images/projects/final/img2.jpeg',
      '/images/projects/final/img4.jpeg',
      '/images/projects/final/img5.jpeg',
      '/images/projects/final/img6.png'
    ]
  },
  {
    id: 'zynq-high-speed-pcb',
    title: 'Zynq-7000 High-Speed PCB with Gigabit Ethernet',
    year: 'Ongoing',
    subtitle: 'High-Speed PCB Design | DDR3 Memory Interface | Ball Grid Array Routing',
    categories: ['PCB Designing', 'FPGA', 'Circuit Designing'],
    description: [
      'Designing a multilayer PCB schematic and layout for a Xilinx Zynq-7000 SoC (XC7Z007S) integrating DDR3 memory and Gigabit Ethernet.',
      'Working on component integration and high-speed interface involving DDR3, RTL8211F Ethernet PHY, and RJ45 magnetics.',
      'PCB stack up planning, power distribution, decoupling, grounding, signal integrity and reduce crosstalk for high-speed digital interfaces with BGA routing.',
    ],
    metrics: [
      { label: 'SoC', value: 'Xilinx Zynq-7000 (XC7Z007S)' },
      { label: 'Memory', value: 'DDR3 Interface' },
      { label: 'Ethernet', value: 'RTL8211F PHY + RJ45' },
      { label: 'Design Scope', value: 'BGA Routing & Crosstalk Reduction' },
    ],
    tags: ['Zynq-7000', 'DDR3', 'Gigabit Ethernet', 'RTL8211F', 'BGA Routing', 'Signal Integrity', 'Altium'],
    order: 2,
    images: [
      '/images/projects/zynq/img.jpeg'
    ],
    articleUrl: 'https://medium.com/@SPSMadusanka/611550bc58fb'
  },
  {
    id: 'smart-holter-monitor',
    title: 'Smart Holter Monitor : PCB Design & Firmware',
    year: '2025',
    subtitle: '5 Lead ECG |STM32U5| Data buffering & management |Interrupt-driven firmware',
    categories: [
      'Medical Instrumentation',
      'Wearables',
      'BioSignal Processing',
      'PCB Designing',
      'Circuit Designing',
    ],
    description: [
      'A holter system using the TI’s medical grade ADS1293 AFE to record and securely send ECG data to the cloud.',
      'STM32 firmware for ECG acquisition, BLE communication, and low-power operation with Interrupts.',
      '4-layer mixed signal PCB with 2 ground layers, accurate trace widths, via stitching and medical grade components for reliable signal quality.',
      'Automatic reports and a mobile/web app for ECG review and patient history.',
      'LSTM based ML model to detect cardiac anomalies.',
    ],
    metrics: [
      { label: 'ECG Leads', value: '5-Lead (ADS1293)' },
      { label: 'MCU', value: 'STM32U5' },
      { label: 'PCB', value: '4-Layer (2 Ground Layers)' },
      { label: 'Firmware', value: 'BLE & Interrupt Low-Power' },
      { label: 'Intelligence', value: 'LSTM Anomaly Detection' },
    ],
    tags: ['STM32U5', 'ADS1293', 'BLE', 'Interrupts', 'Cloud IoT', '4-Layer PCB', 'Via Stitching', 'LSTM', 'ECG'],
    images: [
      '/images/projects/smart-holter-monitor/3d.jpg',
      '/images/projects/smart-holter-monitor/pcb.jpg',
      '/images/projects/smart-holter-monitor/altium.jpg',
      '/images/projects/smart-holter-monitor/system.jpg',
      '/images/projects/smart-holter-monitor/ads.jpg',
      '/images/projects/smart-holter-monitor/ecg.jpg',
    ],
    githubUrl: 'https://github.com/SahanWeerasiri/Smart_Holter_Monitor',
    firmwareUrl: 'https://github.com/Madusanka20/ECG_Monitor_Project.git',
    articleUrl:
      'https://medium.com/@SPSMadusanka/designing-a-portable-bluetooth-ecg-monitor-from-pcb-design-to-embedded-firmware-7c71705af5b7',
    order: 3,
  },
  {
    id: 'chopper-instrumentation-amplifier',
    title: 'Chopper-Stabilized Instrumentation Amplifier',
    year: '2026',
    subtitle: 'Analog Circuit Design | Mixed-Signal PCB Design | Noise Reduction',
    categories: ['Circuit Designing', 'PCB Designing', 'Medical Instrumentation', 'BioSignal Processing'],
    description: [
      'Designed a 4-layer mixed-signal PCB for a chopper-based instrumentation amplifier using TMUX1111 analog switches and TLV9064 operational amplifiers.',
      'ESP32-WROOM-32 GPIO clock generation, with dedicated ground planes, via stitching, analog digital separation in placement, & local decoupling for improved signal integrity.',
      'Focused on minimizing switching noise, clock feedthrough, and parasitic coupling in sensitive analog signal paths.',
    ],
    metrics: [
      { label: 'Switches', value: 'TMUX1111' },
      { label: 'Op-Amps', value: 'TLV9064' },
      { label: 'Clock Gen', value: 'ESP32-WROOM-32' },
      { label: 'PCB Stackup', value: '4-Layer Mixed-Signal' },
    ],
    tags: ['Analog Circuit Design', 'Mixed-Signal PCB', 'TMUX1111', 'TLV9064', 'ESP32', 'Noise Reduction'],
    images: [
      '/images/projects/chopper-amplifier/diagram.png',
      '/images/projects/chopper-amplifier/ch3.jpeg',
      '/images/projects/chopper-amplifier/ch1.jpeg',
      '/images/projects/chopper-amplifier/ch2.jpeg',
      '/images/projects/chopper-amplifier/3d-view.jpg',
      '/images/projects/chopper-amplifier/copper-layer.jpg',
      '/images/projects/chopper-amplifier/top-layer.jpg',
    ],
    imageCaptions: {
      '/images/projects/chopper-amplifier/ch1.jpeg': 'Final output with minimal offset noise and gain',
      '/images/projects/chopper-amplifier/ch2.jpeg': 'Clock signal from ESP GPIO',
      '/images/projects/chopper-amplifier/ch3.jpeg': 'LT Spice Simulation',
    },
    githubUrl: 'https://github.com/Madusanka20/Chopper-Stabilized-Instrumentation-Amplifier',
    articleUrl: 'https://medium.com/@SPSMadusanka/designing-a-chopper-stabilized-instrumentation-amplifier-pcb-e282cb8994ae',
    order: 4,
  },
  {
    id: 'inverted-f-coplanar-pcb-antenna',
    title: 'Design and Simulation of Inverted-F Coplanar PCB Antenna',
    year: 'Ongoing',
    subtitle: 'MATLAB | Antenna Toolbox | RF Engineering | Electromagnetic Simulation',
    categories: ['Antenna Designing'],
    description: [
      'An inverted-F coplanar PCB antenna for 2.4 GHz wireless applications using MATLAB Antenna Toolbox.',
      'Performing electromagnetic simulations to analyse antenna characteristics, including S11, impedance matching and radiation patterns.',
      'Exploring antenna optimization, PCB design and Gerber file generation for wireless hardware applications.',
    ],
    metrics: [
      { label: 'Topology', value: 'Inverted-F Coplanar PCB Antenna' },
      { label: 'Frequency', value: '2.4 GHz' },
      { label: 'Toolbox', value: 'MATLAB Antenna Toolbox' },
      { label: 'Analysis', value: 'S11, Impedance Matching & Radiation Patterns' },
    ],
    tags: [
      'MATLAB',
      'Antenna Toolbox',
      'RF Engineering',
      'Electromagnetic Simulation',
      '2.4 GHz',
    ],
    articleUrl: 'https://medium.com/@SPSMadusanka/designing-a-2-4-ghz-pcb-antenna-using-matlab-ab324429d5b0',
    order: 5,
    images: [
      '/images/projects/pcb-antena/a2.jpeg',
      '/images/projects/pcb-antena/a1.jpeg'
    ]
  },
  // {
  //   id: 'fpga-hardware-acceleration',
  //   title: 'FPGA Hardware Acceleration for Real-Time Signal Processing and Edge AI',
  //   year: '2026–2027',
  //   subtitle: 'FPGA | Signal Processing | Vivado | Hardware Acceleration',
  //   categories: ['FPGA'],
  //   description: [
  //     'Building a Zynq-based sensor processing and Edge AI platform using the Digilent Zybo board.',
  //     'Real-time signal processing in FPGA hardware and integrate it with the ARM processor using AXI and DMA. FPGA based AI acceleration.',
  //   ],
  //   metrics: [
  //     { label: 'Board', value: 'Digilent Zybo (Zynq)' },
  //     { label: 'Architecture', value: 'ARM + FPGA Hardware' },
  //     { label: 'Interconnect', value: 'AXI & DMA' },
  //     { label: 'Toolchain', value: 'Vivado' },
  //   ],
  //   tags: ['FPGA', 'Zynq', 'Digilent Zybo', 'Vivado', 'AXI', 'DMA', 'Signal Processing', 'Edge AI'],
  //   articleUrl:
  //     'https://medium.com/@SPSMadusanka/exploring-fpga-hardware-acceleration-for-real-time-signal-processing-and-edge-ai-11fc6217673d',
  //   order: 5,
  //   images: ['/images/projects/hardware/image.png']
  // },

  {
    id: 'inbite-project',
    title: 'InBite: Towards Designing Real-time Configurable Auditory Dining Experience for Each Bite',
    year: '2026',
    subtitle: 'Human-Computer Interaction (HCI) | Human-Food Interaction | Smart Fork | ACM CHI 2026',
    categories: ['Human Computer Interaction (HCI)', 'PCB Designing'],
    description: [
      'Interactive smart fork and mobile companion app designed at Exertion Games Lab, Monash University, for multisensory dining experiences.',
      'Allows diners to generate AI-backed music grounded in their current sensory state and transfer audio to the fork for playback.',
      'Uses fork-integrated sensors to track ingestion trajectories and intake states, dynamically modulating the audio response in real-time for each bite.',
      'Published and presented at the ACM CHI 2026 Conference on Human Factors in Computing Systems in Barcelona, Spain.',
    ],
    metrics: [
      { label: 'Venue', value: 'ACM CHI 2026' },
      { label: 'Lab', value: 'Exertion Games Lab' },
      { label: 'Domain', value: 'HCI / Auditory Dining' },
      { label: 'DOI', value: '10.1145/3772363.3799269' },
    ],
    tags: ['HCI', 'Human-Food Interaction', 'ACM CHI 2026', 'Smart Fork', 'Auditory Dining', 'Monash University'],
    images: ['/images/projects/inbite/img.jpeg'],
    paperUrl: 'https://doi.org/10.1145/3772363.3799269',
    order: 6,
  },
  {
    id: 'wizard-of-taste-project',
    title:
      'The Wizard of Taste: Demonstrating Multisensory Eating with Electrical Taste and Bone-conduction Auditory Seasoning',
    year: '2026',
    subtitle: 'Human-Computer Interaction (HCI) | Electrical Taste | Bone-Conduction Audio | ACM CHI 2026',
    categories: ['Human Computer Interaction (HCI)'],
    description: [
      'Spoon-based multisensory eating interface developed at Exertion Games Lab, Monash University, combining electrical taste stimulation with bone-conduction auditory seasoning.',
      'Uses electrical stimulation to evoke taste sensations and bone-conduction audio so sound and taste remain perceptible primarily when the spoon is placed in the mouth.',
      'Demonstrated across three interactive scenes — happy, scary, and calming — paired with churros, chocolate, and flan.',
      'Winner of a Popular Choice Honorable Mention award at ACM CHI 2026 in Barcelona, Spain.',
    ],
    metrics: [
      { label: 'Venue', value: 'ACM CHI 2026' },
      { label: 'Recognition', value: 'Popular Choice Honorable Mention' },
      { label: 'Interface', value: 'Spoon-Based HCI' },
      { label: 'DOI', value: '10.1145/3772363.3799379' },
    ],
    tags: ['HCI', 'Human-Food Interaction', 'Electrical Taste', 'Bone Conduction', 'ACM CHI 2026', 'Monash University'],
    images: ['/images/projects/wizard/fork.jpeg'],
    paperUrl: 'https://doi.org/10.1145/3772363.3799379',
    order: 7,
  },
  {
    id: 'analog-ecg-monitor',
    title: 'Analog Electrocardiogram Acquisition Circuit Design',
    year: '2024',
    subtitle: 'Circuit Design | Higher order filter design | Biosignal Processing | FFT',
    categories: ['Medical Instrumentation', 'Circuit Designing', 'BioSignal Processing'],
    description: [
      'Fully analog circuit for process ECG obtained by wet electrodes.',
      'Implemented using TL072CP Opamp for high Common Mode Rejection Ratio (CMRR). A right leg drive circuit further reduces common-mode noise by feeding an inverted signal back into the body.',
      'Filtering is achieved through high-pass (0.15 Hz), low-pass (164 Hz Bessel), and notch filters (50/60 Hz) to clean the signal.',
    ],
    metrics: [
      { label: 'Op-Amp', value: 'TL072CP' },
      { label: 'CMRR Boost', value: 'Right Leg Drive' },
      { label: 'High-Pass', value: '0.15 Hz' },
      { label: 'Low-Pass', value: '164 Hz Bessel' },
      { label: 'Notch', value: '50/60 Hz' },
    ],
    tags: ['Analog Circuit Design', 'TL072CP', 'Right Leg Drive', 'Biosignal Processing', 'FFT', 'Filter Design'],
    images: [
      '/images/projects/analog-ecg/product-analog.jpg',
      '/images/projects/analog-ecg/soldered-pcb.jpg',
      '/images/projects/analog-ecg/3d.png',
      '/images/projects/analog-ecg/waveform.png',
    ],
    githubUrl: 'https://github.com/Banu-Liyanage/AnalogHeart-by-Meditrones',
    videoUrl: 'https://www.youtube.com/watch?v=D0-yDFhipIw',
    order: 8,
  },
  {
    id: 'industrial-autonomous-mobile-robot',
    title: 'Industrial Autonomous Mobile Robot',
    year: '2025',
    subtitle: 'Lidar | Slam | Nvidia Jetson Nano | IMU | Molding Design (Solidworks)',
    categories: ['Robotics', 'Circuit Designing', 'PCB Designing'],
    description: [
      'Developed an autonomous mobile robot (AMR) integrating Lidar sensors, IMU, and closed loop stepper motors, utilizing SLAM algorithm for real-time navigation and obstacle avoidance.',
      'Hardware control via an STMF4 MCU and Nvidia Jetson Nano, and designed custom mechanical components using SolidWorks.',
    ],
    metrics: [
      { label: 'Navigation', value: 'LiDAR + SLAM' },
      { label: 'Processing', value: 'NVIDIA Jetson Nano + STMF4 MCU' },
      { label: 'Motors', value: 'Closed Loop Steppers' },
      { label: 'Mechanical', value: 'SolidWorks Custom Enclosure' },
    ],
    tags: ['LiDAR', 'SLAM', 'STMF4', 'Jetson Nano', 'IMU', 'SolidWorks', 'Robotics'],
    githubUrl: 'https://github.com/AMR-Vanguard',
    order: 9,
    images: ['/images/projects/mobile-robot/image.png']
  },
  {
    id: 'autonomous-maze-robot',
    title: 'Autonomous Maze solving Robot',
    year: '2024',
    subtitle: 'ESP-Now | TOF Sensor | PID | N20 Motors | IMU | Flood Fill Algorithm',
    categories: ['Robotics', 'Circuit Designing'],
    description: [
      'Robot using an ESP32, TOF sensors, N20 motors, and motor drivers.',
      'Components were soldered onto stacked dot boards for a compact look.',
      'Gained skills in programming, motor control, sensor integration, and motion planning.',
    ],
    metrics: [
      { label: 'Controller', value: 'ESP32' },
      { label: 'Sensing', value: 'Time-of-Flight Sensors + IMU' },
      { label: 'Algorithm', value: 'Flood Fill & PID' },
      { label: 'Actuators', value: 'N20 Motors + Drivers' },
    ],
    tags: ['ESP32', 'TOF Sensors', 'PID', 'N20 Motors', 'IMU', 'Flood Fill', 'ESP-Now'],
    images: [
      '/images/projects/maze-robot/bot.jpg',
      '/images/projects/maze-robot/1.jpg',
      '/images/projects/maze-robot/3.jpg',
    ],
    githubUrl: 'https://github.com/KiranGunathilaka/Jerry2D2',
    videoUrl: 'https://www.youtube.com/watch?v=u92FBKe0Ezo',
    order: 10,
  },
]

export const cvBlogs: BlogItem[] = [
  {
    id: 'chi-2026-journey-barcelona',
    title: 'CHI 2026 Journey: Presenting, Exploring, and Connecting at CHI ’26 in Barcelona 🇪🇸',
    detail: 'Interactive demonstrations, and global research connections at ACM CHI 2026.',
    summary:
      'Experiences presenting research, demonstrating interactive multisensory technologies, and connecting with the international HCI community at ACM CHI 2026 in Barcelona, Spain.',
    thumbnail: '/images/blogs/chi-2026-journey.jpg',
    href: 'https://medium.com/@SPSMadusanka/712d8794a31b',
    venue: 'Medium',
    readTime: '4 min read',
    badge: 'Conference Experience',
    order: 1,
  },
  {
    id: 'chopper-stabilized-amplifier-pcb',
    title: 'Designing a Chopper-Stabilized Instrumentation Amplifier PCB',
    detail: 'Circuit architecture, Output waveforms and four-layer PCB implementation.',
    summary:
      'Measuring very small DC signals is challenging because electronic amplifiers introduce unwanted errors and noise like input offset voltage and temperature drift. A deep dive into chopper stabilization and 4-layer layout.',
    thumbnail: '/blog-thumb-1.png',
    href: 'https://medium.com/@SPSMadusanka/designing-a-chopper-stabilized-instrumentation-amplifier-pcb-e282cb8994ae',
    venue: 'Medium',
    readTime: '7 min read',
    badge: 'Technical Blog',
    order: 2,
  },
  {
    id: 'zynq-7000-high-speed-pcb-blog',
    title: 'Zynq-7000 High-Speed PCB with Gigabit Ethernet',
    detail: 'Multilayer PCB stack up, DDR3 routing, RTL8211F PHY, and signal integrity.',
    summary:
      'Designing a multilayer PCB schematic and layout for a Xilinx Zynq-7000 SoC (XC7Z007S) integrating DDR3 memory and Gigabit Ethernet, covering BGA routing, decoupling, and crosstalk reduction.',
    thumbnail: '/images/projects/zynq/img.jpeg',
    href: 'https://medium.com/@SPSMadusanka/611550bc58fb',
    venue: 'Medium',
    badge: 'Technical Blog',
    readTime: '4 min read',
    order: 3,
  },
  {
    id: 'inverted-f-coplanar-pcb-antenna-blog',
    title: 'Design and Simulation of Inverted-F Coplanar PCB Antenna',
    detail: 'MATLAB, Antenna Toolbox, RF Engineering, Electromagnetic Simulation',
    summary:
      'An inverted-F coplanar PCB antenna for 2.4 GHz wireless applications using MATLAB Antenna Toolbox, analysing S11, impedance matching and radiation patterns, PCB design and Gerber file generation.',
    href: 'https://medium.com/@SPSMadusanka/designing-a-2-4-ghz-pcb-antenna-using-matlab-ab324429d5b0',
    venue: 'Medium',
    badge: 'Technical Blog',
    order: 4,
    readTime: '3 min read'
  },
]

export const cvPublications: PublicationItem[] = [
  {
    id: 'inbite-chi-2026',
    title: 'InBite: Towards Designing Real-time Configurable Auditory Dining Experience for Each Bite',
    detail:
      'Wang, H., Wu, Y., Madusanka, S. P. S., Fang, Z., Zheng, Y., Luo, H., Deng, J., Elvitigala, D. S., & Florian Mueller. ACM, 2026. DOI: 10.1145/3772363.3799269',
    summary:
      'ACM CHI 2026 Conference in Barcelona , Spain. Demo & Poster Paper Presentations.',
    thumbnail: '/images/publications/InBite.jpeg',
    href: 'https://doi.org/10.1145/3772363.3799269',
    venue: 'ACM CHI 2026',
    badge: 'Conference Paper - Poster',
    order: 1,
  },
  {
    id: 'wizard-of-taste-chi-2026',
    title:
      'The Wizard of Taste: Demonstrating Multisensory Eating with Electrical Taste and Bone-conduction Auditory Seasoning',
    detail:
      'Fang, Z., Wang, H., Warushavithana, N. D., Madusanka, S. P. S., et al. CHI EA \'26, ACM, 2026. DOI: 10.1145/3772363.3799379',
    summary:
      'Interactive demonstration paper presenting multisensory eating with electrical taste and bone-conduction auditory seasoning. Winner of Popular Choice Honorable Mention at ACM CHI 2026.',
    thumbnail: '/images/publications/wizard.jpeg',
    href: 'https://doi.org/10.1145/3772363.3799379',
    venue: 'ACM CHI 2026',
    badge: 'Honorable Mention - Demo',
    order: 2,
  },
  {
    id: 'forkestra-ijhcs-2026',
    title:
      'Forkestra: Exploring the Design of Live Sonic Co-Configuration Across the Kitchen and Dining Table in Restaurant Dining',
    detail:
      'Wang, H., Zheng, Y., Madusanka, S. P. S., Fang, Z., Luo, H., Wu, Y., Deng, J., Li, Z., Montoya Vega, M. F., Elvitigala, D. S., & Florian \'Floyd\' Mueller. Submitted to International Journal of Human-Computer Studies (2026) — Under Review.',
    summary:
      'Presents Forkestra, a set of interactive forks enabling chefs and diners to reshape an ongoing stream of AI-generated music through spoken prompts while producing responsive real-time sonification. Evaluated in a restaurant study with three professional chefs and 13 diners, deriving five themes and six design implications for HFI.',
    venue: 'IJHCS 2026',
    badge: 'Under Review',
    order: 3,
    thumbnail: '/images/publications/fork.jpeg',
  },
]

export const cvRecognitions: RecognitionItem[] = [
  {
    id: 'chi-2026-honorable-mention',
    title: 'The popular choice honorable mention award -CHI’26',
    subtitle: 'Interactive Demo: "The Wizard Of Taste"',
    event: 'ACM CHI 2026 Conference on Human Factors in Computing Systems',
    year: '2026',
    description:
      'Our paper won one of the popular choice honorable mention awards for interactive demo “The Wizard Of Taste ” in CHI’26 Barcelona.',
    badge: 'CHI’26 Barcelona Award',
    image: '/images/achievements/CHI.png',
    link: 'https://www.linkedin.com/posts/don-samitha-elvitigala-b1870836_chi2026-ugcPost-7451253761005477888-6FSm/',
  },
]

export const cvCompetitions: CompetitionItem[] = [
  {
    id: 'sliot-2025',
    title: 'Champions : Sri Lanka IOT Challenge (SLIOT)2025',
    subtitle: 'Smart IOT base Holter Monitor',
    organizer: 'Organised By SLT Mobitel , Institution of Engineers Sri Lanka (IESL)',
    year: '2025',
    description: 'Sri Lanka’s Biggest IOT innovation Competition.',
    award: 'Champions',
    image: '/images/achievements/sliot.jpg',
    link: 'https://www.linkedin.com/posts/sahan-madusanka-64347223a_smartcare-sliot2025-iot-ugcPost-7324073720589778945-DuM5/',
    githubUrl: 'https://github.com/SahanWeerasiri/Smart_Holter_Monitor',
  },
  {
    id: 'iesl-robogames-2024',
    title: '1st Runner Up :IESL Robogames SriLanka 2024',
    subtitle: 'National Robotics Competition',
    organizer: 'Organized by SLT Mobitel ,Institution of Engineers Sri Lanka (IESL)',
    year: '2024',
    award: '1st Runner Up',
    image: '/images/achievements/robogames2.png',
    link: 'https://www.linkedin.com/posts/sahan-madusanka-64347223a_robotics-pathplanning-dfs-ugcPost-7317760589399736320-o942/',
    githubUrl: 'https://github.com/Madusanka20/IESL_RoboGames_2024',
  },
  {
    id: 'sliit-robofest-2024',
    title: '1st Runner Up : SLITT Robofest 2024',
    subtitle: 'Micromouse robot',
    organizer: 'Organised By Sri Lanka Institute of Information Technology',
    year: '2024',
    description: 'National level Robotic Competition.',
    award: '1st Runner Up',
    image: '/images/projects/maze-robot/bot.jpg',
    link: 'https://www.linkedin.com/posts/sahan-madusanka-64347223a_sliitrobofest-jerry2d2-robotics-ugcPost-7294718554132688896-T1aR/',
    githubUrl: 'https://github.com/KiranGunathilaka/micromouse-platformio',
  },
  {
    id: 'ieee-micromaze-2024',
    title: '1st Runner Up : IEEE MicroMaze Competition 2024',
    subtitle: 'Autonomous Maze-Solving Robot',
    organizer: 'Organized By IIT Campus - SriLanka',
    year: '2024',
    award: '1st Runner Up',
    image: '/images/achievements/micromaze.jpg',
    link: 'https://www.linkedin.com/posts/sahan-madusanka-64347223a_micromaze-ieeeiit-ieeeras-ugcPost-7292701072014331904-VPHd/',
    githubUrl: 'https://github.com/KiranGunathilaka/micromouse-platformio',
  },
]

export const cvAthletics: AthleticItem[] = [
  {
    id: 'inter-university-swimming',
    title: 'Inter University Swimming Champioship 2024/2025/2026- Champions',
    organization: 'Sri Lanka Universities Sports Association (SLUSA)',
    period: '2024 / 2025 / 2026',
    description: 'Champions across three consecutive inter-university championships.',
    badge: 'Champions (3x)',
    image: '/images/achievements/swimming/img1.jpeg',
  },
  {
    id: 'university-colors-swimming',
    title: 'Awarded colors (2024 / 2025): Individual swimming performance.',
    organization: 'University Of Moratuwa - Sri Lanka',
    period: '2024 / 2025',
    description: 'Awarded colors in recognition of excellence in individual swimming performance.',
    badge: 'University Colors',
    image: '/images/achievements/swimming/img2.jpeg',
  },
]

export const cvLeadership: LeadershipItem[] = [
  {
    id: 'ieee-embs-webmaster',
    role: 'Assistant Web Master Year 24/25',
    organization: 'IEEE Engineering in Medicine and Biology Society (EMBS)',
    chapter: 'University Of Moratuwa Branch',
    period: '2024 / 2025',
    description:
      'Serving as Assistant Web Master for the IEEE Engineering in Medicine and Biology Society (EMBS) University of Moratuwa Student Branch.',
  },
  {
    id: 'electronic-club-member',
    role: 'Member',
    organization: 'Electronic Club',
    chapter: 'University Of Moratuwa - Sri Lanka',
    period: '2023 - 2027',
    description: 'Electronic Club Member (2023-2027) at University Of Moratuwa.',
  },
]

export const cvCertifications: CertificationItem[] = [
  {
    id: 'google-genai',
    title: 'Introduction to Generative AI by Google',
    issuer: 'Google',
    description: 'Basics of generative models, LLMs, transformer architecture, ethical AI use.',
    link: 'https://www.linkedin.com/posts/share-7123554482059153408-GAy8/',
  },
  {
    id: 'deeplearning-ml',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI / Stanford',
    description: 'Regression/classification, gradient descent, model evaluation',
    link: 'https://www.linkedin.com/posts/share-7197959715639746561-f_3h/',
  },
  {
    id: 'healthcare-systems-engineering',
    title: 'Foundation of Healthcare Systems Engineering',
    issuer: 'Healthcare Systems Engineering',
    description: 'FDA approvals, IEC Standards, quality improvement, health informatics basics.',
    link: 'https://www.linkedin.com/posts/share-7143785694706950145-HI9y/',
  },
]

export const cvSkills = {
  hardwarePlatforms: [
    'STM32',
    'nRF / Texas Instrument',
    'FPGA (Xilinx)- Vivado',
    'Esp32/ Arduino',
  ],
  developerTools: [
    'Altium PCB Designer',
    'STM32CubeIDE',
    'Proteus/ LT Spice',
    'SolidWorks ( Basics )',
    'MATLAB',
    'Ansys',
  ],
  programmingAndHdls: ['Python & Libraries', 'C/C++', 'HDL ( System Verilog)'],
  other: [
    'Antenna Design',
    'Lab Equipment (Multimeter, Logic Analyzer, Oscilloscope, etc.)',
    'SMD Soldering',
    'Version control',
    'Latex / Overleaf',
    'MS Office',
  ],
  interestAreas: [
    'PCB Designing and Debugging ( High-Speed / RF / Mixed Signal/ Flex )',
    'Circuit Designing',
    'Medical instrumentation , Wearables',
    'Human Computer Interaction (HCI)',
    'FPGA / ASIC',
    'Robotics',
    'BioSignal processing / Medical Imaging',
  ],
}

export const cvCoursework = [
  'Embedded System EN4440',
  'Analog Circuit Design EN2091',
  'Medical Electronics & Instrumentation BM4111',
  'Electronic Control System EN4660',
  'Electronic Circuits and Analysis EN2014',
  'Data Structures and Algorithm CS2023',
  'Intro. telecommunication & Network EN1054',
  'Robotics EN3563',
  'Calculus MA2024 / Linear Algebra MA2034',
  'Bio Signal Processing BM4152',
  'Digital Signal Processing EN3551',
]

export const cvLanguages = ['English (Fluent)', 'Sinhala (Native)']

export const cvReferences: ReferenceItem[] = [
  {
    id: 'ref-dr-don-samitha-elvitigala',
    name: 'Dr. Don Samitha Elvitigala',
    title: 'Assistant Professor',
    department: 'Department of Human Centred Computing',
    institution: 'Monash university',
    location: 'Clayton, VIC . Australia',
    email: 'Don.Elvitigala@monash.edu',
  },
  {
    id: 'ref-dr-pranjeevan-kulasingham',
    name: 'Dr. Pranjeevan Kulasingham',
    qualifications: 'B.Sc. Eng. (Moratuwa), Ph.D. (University of Maryland, USA)',
    title: 'Senior Lecturer',
    department: 'Department of Electronic & Telecommunication Engineering, Faculty of Engineering',
    institution: 'University of Moratuwa',
    location: 'Sri Lanka',
    email: 'pranjeevank@uom.lk',
  },
]
