import { IconProps } from "@/utils/props";

const AiIcon = (props: IconProps) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path fillRule="evenodd" clipRule="evenodd" d="M4.24316 0H19.7568C22.0904 0 24 1.90956 24 4.24315V19.7569C24 22.0904 22.0904 24 19.7568 24H4.24316C1.90956 24 0 22.0904 0 19.7569V4.24315C0 1.90956 1.90956 0 4.24316 0Z" fill="url(#paint0_linear_1_36222)" />
      <path d="M13.5401 19.757L12.6051 16.8848H6.38999L5.45503 19.757H2.1377L7.59468 3.7937H11.4035L16.8814 19.757H13.5401ZM7.36992 13.9419H11.6462L9.50953 7.41785L7.36992 13.9419Z" fill="#14171D" />
      <path d="M17.6787 3.79309H20.7503V19.7564H17.6787V3.79309Z" fill="#14171D" />
      <defs>
        <linearGradient id="paint0_linear_1_36222" x1="2.12213" y1="20.1694" x2="21.9949" y2="3.26269" gradientUnits="userSpaceOnUse">
          <stop stopColor="#12C2E7" />
          <stop offset="1" stopColor="#6AFB6E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default AiIcon;
