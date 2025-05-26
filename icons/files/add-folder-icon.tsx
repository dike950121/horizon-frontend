import { IconProps } from "@/utils/props"

const AddFolderIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      {...props}
    >
      <g filter="url(#filter0_d_40000199_26627)">
        <path d="M11.3112 10.6H22.689C22.8776 10.6 23.0585 10.6749 23.1918 10.8083C23.3252 10.9416 23.4001 11.1225 23.4001 11.3111V22.6889C23.4001 22.8775 23.3252 23.0584 23.1918 23.1917C23.0585 23.3251 22.8776 23.4 22.689 23.4H11.3112C11.1226 23.4 10.9417 23.3251 10.8084 23.1917C10.675 23.0584 10.6001 22.8775 10.6001 22.6889V11.3111C10.6001 11.1225 10.675 10.9416 10.8084 10.8083C10.9417 10.6749 11.1226 10.6 11.3112 10.6ZM16.289 16.2889H13.4445V17.7111H16.289V20.5556H17.7112V17.7111H20.5557V16.2889H17.7112V13.4444H16.289V16.2889Z" fill="#F9CD5D" />
      </g>
      <defs>
        <filter id="filter0_d_40000199_26627" x="0.600098" y="0.599998" width="32.8" height="32.8" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.976471 0 0 0 0 0.803922 0 0 0 0 0.364706 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_40000199_26627" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_40000199_26627" result="shape" />
        </filter>
      </defs>
    </svg>
  )
}

export default AddFolderIcon