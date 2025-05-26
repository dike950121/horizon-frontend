import { IconProps } from "@/utils/props"

const RenameIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      {...props}
    >
      <g filter="url(#filter0_d_40000940_46577)">
        <path d="M10.6427 9.95526C11.8524 8.90703 13.4 8.33103 15.0007 8.33326C18.6827 8.33326 21.6673 11.3179 21.6673 14.9999C21.6673 16.4239 21.2207 17.7439 20.4607 18.8266L18.334 14.9999H20.334C20.3341 13.9543 20.0268 12.9318 19.4504 12.0594C18.874 11.1871 18.0539 10.5034 17.0921 10.0933C16.1303 9.68332 15.0691 9.56506 14.0406 9.75327C13.0121 9.94148 12.0616 10.4279 11.3073 11.1519L10.6427 9.95526ZM19.3587 20.0446C18.1489 21.0928 16.6013 21.6688 15.0007 21.6666C11.3187 21.6666 8.33398 18.6819 8.33398 14.9999C8.33398 13.5759 8.78065 12.2559 9.54065 11.1733L11.6673 14.9999H9.66732C9.66723 16.0455 9.97449 17.0681 10.5509 17.9404C11.1273 18.8128 11.9474 19.4965 12.9092 19.9065C13.871 20.3165 14.9322 20.4348 15.9607 20.2466C16.9892 20.0584 17.9397 19.572 18.694 18.8479L19.3587 20.0446Z" fill="#FFF" />
      </g>
      <defs>
        <filter id="filter0_d_40000940_46577" x="0.333984" y="0.333252" width="29.334" height="29.3333" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset />
          <feGaussianBlur stdDeviation="4" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.976471 0 0 0 0 0.803922 0 0 0 0 0.364706 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_40000940_46577" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_40000940_46577" result="shape" />
        </filter>
      </defs>
    </svg>
  )
}

export default RenameIcon