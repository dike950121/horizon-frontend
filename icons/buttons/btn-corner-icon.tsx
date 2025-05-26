import { IconProps } from "@/utils/props"

const BtnCornerIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="6"
      height="6"
      viewBox="0 0 6 6"
      fill="none"
      {...props}
    >
      <path d="M2.98023e-08 0H1V6H4.37112e-08L2.98023e-08 0Z" fill="currentColor" />
      <path d="M6 0V1L0 1L2.98023e-08 0H6Z" fill="currentColor" />
    </svg>
  )
}

export default BtnCornerIcon