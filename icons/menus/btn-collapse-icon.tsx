import { IconProps } from "@/utils/props"

const BtnCollapseIcon = (props: IconProps) => {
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
        <path d="M6.66663 10L11.6666 5V15L6.66663 10Z" fill="#CEFFF0" fillOpacity="0.5"/>
    </svg>
  )
}

export default BtnCollapseIcon