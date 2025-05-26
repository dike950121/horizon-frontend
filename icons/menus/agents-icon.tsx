import { IconProps } from "@/utils/props"

const AgentsIcon = (props: IconProps) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-all"
      {...props}
    >
      <path d="M10 11.6668V18.3335H3.33337C3.33337 16.5654 4.03575 14.8697 5.286 13.6195C6.53624 12.3692 8.23193 11.6668 10 11.6668ZM15 17.9168L12.5509 19.2043L13.0184 16.4777L11.0375 14.546L13.7759 14.1477L15 11.6668L16.225 14.1477L18.9625 14.546L16.9817 16.4777L17.4484 19.2043L15 17.9168ZM10 10.8335C7.23754 10.8335 5.00004 8.596 5.00004 5.8335C5.00004 3.071 7.23754 0.833496 10 0.833496C12.7625 0.833496 15 3.071 15 5.8335C15 8.596 12.7625 10.8335 10 10.8335Z" fill="currentColor" />
    </svg>
  )
}

export default AgentsIcon