import React from 'react'

interface TechIconProps {
  name: string
  className?: string
  size?: number
}

export function TechIcon({ name, className = '', size = 16 }: TechIconProps) {
  const normalized = name.toLowerCase().trim()

  // 1. Python
  if (normalized.includes('python')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M11.91 2C6.88 2 7.2 4.19 7.2 4.19L7.22 6.47H12.02V7.21H5.16C5.16 7.21 2 6.84 2 11.96C2 17.07 4.76 16.85 4.76 16.85H6.4V14.52C6.4 14.52 6.25 11.73 9.07 11.73H13.82C13.82 11.73 16.48 11.83 16.48 9.25V4.6C16.48 4.6 16.94 2 11.91 2ZM9.3 3.52C9.77 3.52 10.15 3.9 10.15 4.37C10.15 4.84 9.77 5.22 9.3 5.22C8.83 5.22 8.45 4.84 8.45 4.37C8.45 3.9 8.83 3.52 9.3 3.52Z"
          fill="#3776AB"
        />
        <path
          d="M12.09 22C17.12 22 16.8 19.81 16.8 19.81L16.78 17.53H11.98V16.79H18.84C18.84 16.79 22 17.16 22 12.04C22 6.93 19.24 7.15 19.24 7.15H17.6V9.48C17.6 9.48 17.75 12.27 14.93 12.27H10.18C10.18 12.27 7.52 12.17 7.52 14.75V19.4C7.52 19.4 7.06 22 12.09 22ZM14.7 20.48C14.23 20.48 13.85 20.1 13.85 19.63C13.85 19.16 14.23 18.78 14.7 18.78C15.17 18.78 15.55 19.16 15.55 19.63C15.55 20.1 15.17 20.48 14.7 20.48Z"
          fill="#FFD43B"
        />
      </svg>
    )
  }

  // 2. C / C++
  if (normalized.includes('c/c++') || normalized.includes('c++') || normalized === 'c') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 2L2 7.77V16.23L12 22L22 16.23V7.77L12 2Z"
          fill="#00599C"
        />
        <path
          d="M12 4.1L4.1 8.66V15.34L12 19.9L19.9 15.34V8.66L12 4.1Z"
          fill="#004482"
        />
        <path
          d="M12.2 15.2C10.1 15.2 8.7 13.8 8.7 11.9C8.7 10 10.1 8.6 12.2 8.6C13.4 8.6 14.3 9.1 14.8 9.9L13.5 10.8C13.2 10.3 12.7 10 12.2 10C11.1 10 10.2 10.8 10.2 11.9C10.2 13 11.1 13.8 12.2 13.8C12.8 13.8 13.2 13.5 13.6 13L14.8 13.9C14.2 14.7 13.3 15.2 12.2 15.2Z"
          fill="#FFFFFF"
        />
        <path
          d="M15.8 10.8H16.6V12.1H17.9V12.8H16.6V14.1H15.8V12.8H14.5V12.1H15.8V10.8ZM18.7 10.8H19.5V12.1H20.8V12.8H19.5V14.1H18.7V12.8H17.4V12.1H18.7V10.8Z"
          fill="#FFFFFF"
        />
      </svg>
    )
  }

  // 3. HDL / SystemVerilog
  if (normalized.includes('hdl') || normalized.includes('verilog') || normalized.includes('system verilog')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" fill="#008080" />
        <rect x="7" y="7" width="10" height="10" rx="1" fill="#005A5A" />
        {/* Logic waveform traces */}
        <path
          d="M8 12H10L11 9.5L13 14.5L14 12H16"
          stroke="#00E5FF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Silicon pins */}
        <path
          d="M2 9H4M2 12H4M2 15H4M20 9H22M20 12H22M20 15H22M9 2V4M12 2V4M15 2V4M9 20V22M12 20V22M15 20V22"
          stroke="#00E5FF"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  // 4. MATLAB
  if (normalized.includes('matlab')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        {/* Iconic MATLAB L-Shaped 3D Surface / Membrane */}
        <path
          d="M3 15C5 13 8 7 11 6C13 5 15 11 17 14C19 16 21 16 22 17L19 19C16 19 14 18 11 16C8 14 6 17 3 18V15Z"
          fill="#E16726"
        />
        <path
          d="M11 6C13 12 16 18 22 17C17 21 12 20 8 19C5 18 3 18 3 15C5 13 8 7 11 6Z"
          fill="#C44B15"
          opacity="0.85"
        />
        <path
          d="M11 6L14 14L19 19L11 16L6 17L11 6Z"
          stroke="#FFE0B2"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  // 5. STM32 / STM32CubeIDE
  if (normalized.includes('stm32')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#03234B" />
        <path
          d="M6 14.5L10 8.5L13 12.5L17.5 7.5"
          stroke="#39A9DC"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17.5" cy="7.5" r="1.5" fill="#39A9DC" />
        <text
          x="12"
          y="18.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="5"
          fontFamily="monospace"
          fontWeight="bold"
        >
          ST
        </text>
      </svg>
    )
  }

  // 6. FPGA / Xilinx
  if (normalized.includes('fpga') || normalized.includes('xilinx')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#D0102A" />
        <path
          d="M7 8L11 12L7 16H9.5L13.5 12L9.5 8H7ZM12 8L16 12L12 16H14.5L18.5 12L14.5 8H12Z"
          fill="#FFFFFF"
        />
      </svg>
    )
  }

  // 7. nRF / Nordic
  if (normalized.includes('nrf') || normalized.includes('nordic')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#00A9CE" />
        <path
          d="M7 17V7L14 17V7"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="12" r="2" fill="#FFFFFF" />
      </svg>
    )
  }

  // 8. ESP32 / Arduino
  if (normalized.includes('esp32') || normalized.includes('arduino')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="3" fill="#00979D" />
        {/* Infinity symbol */}
        <path
          d="M8.5 9C6.8 9 5.5 10.3 5.5 12C5.5 13.7 6.8 15 8.5 15C9.8 15 10.9 14.1 11.5 13L12.5 11C13.1 9.9 14.2 9 15.5 9C17.2 9 18.5 10.3 18.5 12C18.5 13.7 17.2 15 15.5 15C14.2 15 13.1 14.1 12.5 13"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M7.5 12H9.5M14.5 12H16.5M15.5 11V13" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    )
  }

  // 9. Altium Designer
  if (normalized.includes('altium')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#A58F58" />
        <path
          d="M12 6L6.5 17H9.5L12 11.5L14.5 17H17.5L12 6Z"
          fill="#FFFFFF"
        />
        <circle cx="12" cy="14" r="1.5" fill="#A58F58" />
      </svg>
    )
  }

  // 10. VS Code
  if (normalized.includes('vs code') || normalized.includes('vscode')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M17.8 2.2L12.4 7.2L6.8 2.8L4.2 4.1L8.6 11.9L2 16.9L4.4 19.9L12.2 13.7L17.8 18.9L22 17.2V3.8L17.8 2.2Z"
          fill="#007ACC"
        />
        <path
          d="M17.8 2.2L12.4 7.2L17.8 12.1V2.2Z"
          fill="#1F8AD2"
        />
        <path
          d="M17.8 12.1L12.2 13.7L17.8 18.9V12.1Z"
          fill="#0065A9"
        />
      </svg>
    )
  }

  // 11. SolidWorks
  if (normalized.includes('solidworks')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#E42528" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
        >
          SW
        </text>
      </svg>
    )
  }

  // 12. Proteus / LTspice
  if (normalized.includes('proteus') || normalized.includes('spice')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#3E4EB8" />
        {/* Op-amp triangle */}
        <polygon points="7,7 17,12 7,17" fill="#FFFFFF" />
        <path d="M4 9H7M4 15H7M17 12H20" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }

  // 13. Ansys
  if (normalized.includes('ansys')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#FFB71B" />
        <path
          d="M7 17L12 7L17 17H13.8L12 12.5L10.2 17H7Z"
          fill="#000000"
        />
      </svg>
    )
  }

  // 14. Linux
  if (normalized.includes('linux')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" fill="#FFC107" />
        <circle cx="12" cy="8" r="4.5" fill="#212121" />
        <ellipse cx="12" cy="14.5" rx="6" ry="5.5" fill="#212121" />
        <ellipse cx="12" cy="15" rx="4" ry="4" fill="#FFFFFF" />
        <circle cx="10.5" cy="7.5" r="0.8" fill="#FFFFFF" />
        <circle cx="13.5" cy="7.5" r="0.8" fill="#FFFFFF" />
        <polygon points="12,8.5 10.5,10.5 13.5,10.5" fill="#FF9800" />
      </svg>
    )
  }

  // 15. NumPy
  if (normalized.includes('numpy')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <polygon points="12,3 21,8 21,16 12,21 3,16 3,8" fill="#013243" />
        <polygon points="12,3 21,8 12,13 3,8" fill="#4DABCF" />
        <polygon points="12,13 21,8 21,16 12,21" fill="#013243" />
        <polygon points="3,8 12,13 12,21 3,16" fill="#005A7A" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7"
          fontFamily="monospace"
          fontWeight="bold"
        >
          NP
        </text>
      </svg>
    )
  }

  // 16. LaTeX / Overleaf
  if (normalized.includes('latex') || normalized.includes('overleaf')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#43B02A" />
        {/* Leaf / Overleaf green leaf logo */}
        <path
          d="M12 6C8 7 6 11 6 15C9 15 13 13 15 10C17 7 14 6 12 6Z"
          fill="#FFFFFF"
        />
        <path
          d="M12 6C14 9 15 13 18 15C18 11 15 7 12 6Z"
          fill="#A4D882"
        />
      </svg>
    )
  }

  // 17. MS Office
  if (normalized.includes('ms office') || normalized.includes('office')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M14.5 2.5L5 5.8V18.2L8.5 16.9V7.6L14.5 6V18.8L5 18.2L14.5 21.5L19 20.1V3.9L14.5 2.5Z"
          fill="#EB3C00"
        />
      </svg>
    )
  }

  // 18. LinkedIn
  if (normalized.includes('linkedin')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
        <circle cx="7.5" cy="7.5" r="1.4" fill="#FFFFFF" />
        <rect x="6.25" y="10" width="2.5" height="8" rx="0.5" fill="#FFFFFF" />
        <path
          d="M11 10H13.4V11.15C13.85 10.45 14.75 9.85 16 9.85C18.1 9.85 19 11.1 19 13.4V18H16.5V13.85C16.5 12.75 16.05 12 15.05 12C14.05 12 13.5 12.7 13.5 13.85V18H11V10Z"
          fill="#FFFFFF"
        />
      </svg>
    )
  }

  // 19. GitHub
  if (normalized.includes('github')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    )
  }

  // 20. Google Scholar
  if (normalized.includes('scholar')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path d="M12 3L2 9.5L12 16L22 9.5L12 3Z" fill="#4285F4" />
        <path d="M12 3L22 9.5L12 16V3Z" fill="#356AC3" />
        <circle cx="12" cy="14.5" r="5.5" fill="#A0C3FF" />
        <path d="M12 9A5.5 5.5 0 0 0 6.5 14.5A5.5 5.5 0 0 0 12 20V9Z" fill="#76A7FA" />
      </svg>
    )
  }

  // 21. Medium
  if (normalized.includes('medium')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <circle cx="6.75" cy="12" r="4.75" />
        <ellipse cx="15.2" cy="12" rx="2.4" ry="4.4" />
        <ellipse cx="20.1" cy="12" rx="1.15" ry="3.9" />
      </svg>
    )
  }

  // 22. Antenna Design / RF
  if (normalized.includes('antenna')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#0F4C5C" />
        <circle cx="12" cy="9" r="1.5" fill="#38BDF8" />
        <path
          d="M12 10.5V19M9.5 19H14.5"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M8.5 12.2A4.8 4.8 0 0 1 8.5 5.8M15.5 5.8A4.8 4.8 0 0 1 15.5 12.2"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M6.2 14.2A7.8 7.8 0 0 1 6.2 3.8M17.8 3.8A7.8 7.8 0 0 1 17.8 14.2"
          stroke="#7DD3FC"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  // 23. Lab Equipment (Oscilloscope, Multimeter, Logic Analyzer)
  if (
    normalized.includes('lab equipment') ||
    normalized.includes('oscilloscope') ||
    normalized.includes('multimeter')
  ) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" fill="#1E293B" />
        <rect x="4.5" y="6.5" width="11.5" height="9" rx="1.2" fill="#09111E" />
        <path
          d="M5.2 11.2H7L8.2 8.2L10.3 14.1L12.1 9.5L13.5 11.2H15.3"
          stroke="#22D3EE"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18.6" cy="8.5" r="1.2" fill="#94A3B8" />
        <circle cx="18.6" cy="12.5" r="1.2" fill="#94A3B8" />
        <rect x="5" y="16.8" width="10.5" height="1.2" rx="0.6" fill="#475569" />
      </svg>
    )
  }

  // 24. SMD Soldering
  if (normalized.includes('solder')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#14532D" />
        {/* PCB Pads */}
        <rect x="5.5" y="15.5" width="5" height="2.4" rx="0.6" fill="#FBBF24" />
        <circle cx="10.5" cy="16.7" r="1.3" fill="#E2E8F0" />
        {/* Soldering Iron */}
        <path
          d="M17.8 5.2L19.4 6.8L13.6 12.6L12 11L17.8 5.2Z"
          fill="#F97316"
        />
        <path
          d="M12 11L13.6 12.6L10.8 15.8L9.6 14.6L12 11Z"
          fill="#CBD5E1"
        />
      </svg>
    )
  }

  // 25. Version Control / Git
  if (normalized.includes('version control') || normalized.includes('git')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M21.6 11.1L12.9 2.4C12.4 1.9 11.6 1.9 11.1 2.4L9.3 4.2L11.6 6.5C12.1 6.3 12.8 6.4 13.2 6.9C13.7 7.3 13.8 8 13.6 8.5L15.8 10.7C16.3 10.5 17 10.6 17.5 11.1C18.1 11.7 18.1 12.7 17.5 13.3C16.9 13.9 15.9 13.9 15.3 13.3C14.8 12.8 14.7 12.1 15 11.5L12.9 9.5V15.3C13.1 15.4 13.2 15.5 13.3 15.6C13.9 16.2 13.9 17.2 13.3 17.8C12.7 18.4 11.7 18.4 11.1 17.8C10.5 17.2 10.5 16.2 11.1 15.6C11.3 15.4 11.5 15.3 11.7 15.2V9.4C11.5 9.3 11.3 9.2 11.1 9C10.6 8.5 10.5 7.8 10.8 7.2L8.5 4.9L2.4 11.1C1.9 11.6 1.9 12.4 2.4 12.9L11.1 21.6C11.6 22.1 12.4 22.1 12.9 21.6L21.6 12.9C22.1 12.4 22.1 11.6 21.6 11.1Z"
          fill="#F05032"
        />
      </svg>
    )
  }

  // Default fallback chip icon (circuited microchip)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--signal)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </svg>
  )
}
