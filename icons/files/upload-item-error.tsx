
import { IconProps } from "@/utils/props"

const FileUploadItemErrorIcon = (props: IconProps) => {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g filter="url(#filter0_d_279_14338)">
        <path d="M11.5528 10.6943C13.065 9.38397 14.9995 8.66396 17.0003 8.66676C21.6028 8.66676 25.3337 12.3976 25.3337 17.0001C25.3337 18.7801 24.7753 20.4301 23.8253 21.7834L21.167 17.0001H23.667C23.6671 15.6931 23.283 14.4149 22.5625 13.3245C21.8421 12.234 20.8169 11.3794 19.6146 10.8669C18.4123 10.3543 17.0859 10.2065 15.8003 10.4418C14.5147 10.677 13.3265 11.285 12.3837 12.1901L11.5528 10.6943ZM22.4478 23.3059C20.9357 24.6162 19.0012 25.3362 17.0003 25.3334C12.3978 25.3334 8.66699 21.6026 8.66699 17.0001C8.66699 15.2201 9.22533 13.5701 10.1753 12.2168L12.8337 17.0001H10.3337C10.3336 18.3071 10.7176 19.5853 11.4381 20.6757C12.1586 21.7662 13.1837 22.6208 14.386 23.1333C15.5883 23.6458 16.9147 23.7937 18.2004 23.5584C19.486 23.3231 20.6741 22.7152 21.617 21.8101L22.4478 23.3059Z" fill="#F95D5D" />
      </g>
      <defs>
        <filter id="filter0_d_279_14338" x="-1" y="-1" width="36" height="36" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset />
          <feGaussianBlur stdDeviation="4" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.976471 0 0 0 0 0.364706 0 0 0 0 0.364706 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_279_14338" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_279_14338" result="shape" />
        </filter>
      </defs>
    </svg>

  )
}

export default FileUploadItemErrorIcon