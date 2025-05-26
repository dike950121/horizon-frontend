import { IconProps } from "@/utils/props"

const SearchIcon = (props: IconProps) => {
  return (
    <svg 
      width="20" 
      height="20" 
      viewBox="0 0 20 20" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      {...props}
    >
      <path d="M9.16663 1.6665C13.3066 1.6665 16.6666 5.0265 16.6666 9.1665C16.6666 13.3065 13.3066 16.6665 9.16663 16.6665C5.02663 16.6665 1.66663 13.3065 1.66663 9.1665C1.66663 5.0265 5.02663 1.6665 9.16663 1.6665ZM16.2375 15.059L18.595 17.4157L17.4158 18.5948L15.0591 16.2373L16.2375 15.059Z" fill="#CEFFF0" fillOpacity="0.5"/>
    </svg>
  )
}

export default SearchIcon