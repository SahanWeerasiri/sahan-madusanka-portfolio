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
