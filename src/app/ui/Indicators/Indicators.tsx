import type { FC } from 'react'

import { normalize, SCREEN_WIDTH } from '$app/utils'

import styles from './Indicators.module.scss'

export const Indicators: FC<{
  length: number
  offset: number
  /** Реальная ширина одного слайда (вьюпорта карусели), иначе — прежняя оценка по ширине экрана. */
  slideWidth?: number
}> = ({ length, offset, slideWidth: slideW }) => {
  const slide = slideW ?? (SCREEN_WIDTH - normalize(16) + normalize(10))
  const active = slide > 0 ? Math.min(length - 1, Math.max(0, Math.round(offset / slide))) : 0
  return (
    <div className={styles.root}>
      {Array.from({ length }).map((_, i) => (
        <span key={i} className={i === active ? styles.active : styles.dot} />
      ))}
    </div>
  )
}
