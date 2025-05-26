import { IconProps } from "@/utils/props"

const FileUploadItemWarningIcon = (props: IconProps) => {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g filter="url(#filter0_d_279_14357)">
        <path d="M17.0003 25.3334C12.3978 25.3334 8.66699 21.6026 8.66699 17.0001C8.66699 12.3976 12.3978 8.66675 17.0003 8.66675C21.6028 8.66675 25.3337 12.3976 25.3337 17.0001C25.3337 21.6026 21.6028 25.3334 17.0003 25.3334ZM16.167 19.5001V21.1667H17.8337V19.5001H16.167ZM16.167 12.8334V17.8334H17.8337V12.8334H16.167Z" fill="#F9CD5D" />
      </g>
      <defs>
        <filter id="filter0_d_279_14357" x="-1" y="-1" width="36" height="36" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset />
          <feGaussianBlur stdDeviation="4" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.976471 0 0 0 0 0.803922 0 0 0 0 0.364706 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_279_14357" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_279_14357" result="shape" />
        </filter>
      </defs>
    </svg>

  )
}

export default FileUploadItemWarningIcon