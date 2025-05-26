import { IconProps } from "@/utils/props"

const ToastErrorIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <path d="M10.0001 18.3332C5.39758 18.3332 1.66675 14.6023 1.66675 9.99984C1.66675 5.39734 5.39758 1.6665 10.0001 1.6665C14.6026 1.6665 18.3334 5.39734 18.3334 9.99984C18.3334 14.6023 14.6026 18.3332 10.0001 18.3332ZM9.16675 12.4998V14.1665H10.8334V12.4998H9.16675ZM9.16675 5.83317V10.8332H10.8334V5.83317H9.16675Z" fill="#F95D5D" />
    </svg>
  )
}

export default ToastErrorIcon