import { IconProps } from "@/utils/props"

const ChatMessageIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path d="M6.66732 2H9.33398C10.7485 2 12.105 2.5619 13.1052 3.5621C14.1054 4.56229 14.6673 5.91885 14.6673 7.33333C14.6673 8.74782 14.1054 10.1044 13.1052 11.1046C12.105 12.1048 10.7485 12.6667 9.33398 12.6667V15C6.00065 13.6667 1.33398 11.6667 1.33398 7.33333C1.33398 5.91885 1.89589 4.56229 2.89608 3.5621C3.89628 2.5619 5.25283 2 6.66732 2Z" fill="white" />
    </svg>
  )
}

export default ChatMessageIcon