import { IconProps } from "@/utils/props"

const SnoozeIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      {...props}
    >
      <path d="M33 18V42H57C57 48.3652 54.4714 54.4697 49.9706 58.9706C45.4697 63.4714 39.3652 66 33 66C26.6348 66 20.5303 63.4714 16.0294 58.9706C11.5286 54.4697 9 48.3652 9 42C9 28.995 19.74 18 33 18ZM63 6V12L47.019 30H63V36H39V30L54.978 12H39V6H63Z" fill="#CEFFF0" fillOpacity="0.5" />
    </svg>
  )
}

export default SnoozeIcon