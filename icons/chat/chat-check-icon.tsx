import { IconProps } from "@/utils/props";

const CheckIcon = (props: IconProps) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="20" height="20" rx="3" fill="#3EDEAB" />
      <path
        d="M15 6L9 13L6 9.5"
        stroke="#14171D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CheckIcon;
