import { IconProps } from "@/utils/props"

const BtnExpandIcon = (props: IconProps) => {
  return (
    <svg 
      width="20" 
      height="20" 
      viewBox="0 0 20 20" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="20" height="20" fill="#CEFFF0" fillOpacity="0.1"/>
      <path d="M13.3334 10L8.33337 15V5L13.3334 10Z" fill="#CEFFF0" fillOpacity="0.5"/>
    </svg>
  )
}

export default BtnExpandIcon