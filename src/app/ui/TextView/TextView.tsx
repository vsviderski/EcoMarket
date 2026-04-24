import type { CSSProperties, FC, ReactNode } from 'react'

import styles from './TextView.module.scss'

const TEXT_CLASS: Record<string, string> = {
  '12-500': styles.t12_500,
  '14-400': styles.t14_400,
  '14-500': styles.t14_500,
  '14-700': styles.t14_700,
  '15-700': styles.t15_700,
  '15-900': styles.t15_900,
  '20-700': styles.t20_700,
  '20-900': styles.t20_900,
}

export const TextView: FC<{
  children?: ReactNode
  textStyle?: string
  color?: string
  ml?: number
  mr?: number
  mt?: number
  mb?: number
  lh?: number
  style?: CSSProperties
  numberOfLines?: number
}> = ({ children, textStyle, color, ml, mr, mt, mb, lh, style, numberOfLines }) => {
  const className = textStyle ? (TEXT_CLASS[textStyle] ?? '') : ''
  const inline: CSSProperties = {
    color,
    marginLeft: ml,
    marginRight: mr,
    marginTop: mt,
    marginBottom: mb,
    lineHeight: lh,
    WebkitLineClamp: numberOfLines,
    display: numberOfLines ? '-webkit-box' : undefined,
    WebkitBoxOrient: numberOfLines ? 'vertical' : undefined,
    overflow: numberOfLines ? 'hidden' : undefined,
    ...style,
  }
  return (
    <span className={className} style={inline}>
      {children}
    </span>
  )
}
