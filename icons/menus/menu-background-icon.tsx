import { MenuBackgroundIconProps } from '@/utils/props'
import React from 'react'

export const MenuBackgroundIcon: React.FC<MenuBackgroundIconProps> = ({ translateX = 0, ...props }) => {
  return (
    <svg
      width="240"
      height="900"
      viewBox="0 0 240 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `translateX(${translateX}px)`, transition: 'transform 0.3s ease' }}
      {...props}
    >
      <g filter="url(#filter0_b_222_44206)">
        <path
          d="M0 0L222.545 0V44.7968L240 62.5V853L222.545 869V900H0V0Z"
          fill="url(#paint0_linear_222_44206)"
        />
      </g>
      <defs>
        <filter
          id="filter0_b_222_44206"
          x="-30"
          y="-30"
          width="300"
          height="960"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feGaussianBlur in="BackgroundImageFix" stdDeviation="15" />
          <feComposite
            in2="SourceAlpha"
            operator="in"
            result="effect1_backgroundBlur_222_44206"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_backgroundBlur_222_44206"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_222_44206"
          x1="-77.6471"
          y1="402.458"
          x2="297.361"
          y2="407.007"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#14171D" stopOpacity="0" />
          <stop offset="1" stopColor="#20242B" />
        </linearGradient>
      </defs>
    </svg>
  )
}

MenuBackgroundIcon.displayName = 'MenuBackgroundIcon';