import { IconProps } from "@/utils/props"

const VectorIcon = (props: IconProps) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M8.33332 2.5H11.6667C13.4348 2.5 15.1305 3.20238 16.3807 4.45262C17.6309 5.70286 18.3333 7.39856 18.3333 9.16667C18.3333 10.9348 17.6309 12.6305 16.3807 13.8807C15.1305 15.131 13.4348 15.8333 11.6667 15.8333V18.75C7.49999 17.0833 1.66666 14.5833 1.66666 9.16667C1.66666 7.39856 2.36904 5.70286 3.61928 4.45262C4.86952 3.20238 6.56521 2.5 8.33332 2.5Z" fill="#F9CD5D"/>
    </svg>
  )
}

export default VectorIcon