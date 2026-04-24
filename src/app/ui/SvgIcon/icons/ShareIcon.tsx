import type { FC } from 'react'

import styles from '../SvgIcon.module.scss'

export const ShareIcon: FC<{
  stroke?: string
  size?: number
}> = ({ stroke = 'currentColor', size = 22 }) => (
  <svg
    className={styles.icon}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M12 17V8M8.5 11.5 12 8 15.5 11.5M5 20h14"
      stroke={stroke}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)
