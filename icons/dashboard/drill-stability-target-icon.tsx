import { IconProps } from "@/utils/props"

const DrillStabilityTargetIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="190"
      height="80"
      viewBox="0 0 190 80"
      fill="none"
      {...props}
    >
      <path d="M1 11.92V1H11.92" stroke="#F9CD5D" strokeWidth="2" />
      <path d="M189 68.08L189 79L178.08 79" stroke="#F9CD5D" strokeWidth="2" />
      <path d="M11.92 79L1 79L1 68.08" stroke="#F9CD5D" strokeWidth="2" />
      <path d="M178.08 1L189 1L189 11.92" stroke="#F9CD5D" strokeWidth="2" />
      <circle cx="95.16" cy="40.16" r="17.16" fill="white" />
      <circle cx="95.1594" cy="40.1601" r="6.50139" fill="#F9CD5D" stroke="#F9CD5D" strokeWidth="2.59722" />
    </svg>
  )
}

export default DrillStabilityTargetIcon