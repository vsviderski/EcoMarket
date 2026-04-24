import type { CSSProperties } from 'react'

export const normalize = (n: number): number => n

export const SCREEN_WIDTH: number = typeof window !== 'undefined' ? window.innerWidth : 375

export const PRODUCT_WIDTH = 140
export const PRODUCT_HEIGHT = 200

export function circle(size: number, backgroundColor: string): CSSProperties {
  return {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    flexShrink: 0,
  }
}

export function getWeight(weight: string | undefined, edZim: string): string {
  if (weight == null || weight === '') return ''
  return `${weight} ${edZim}`.trim()
}

/** Совместимость с RN makeStyles — в веб-версии стили в SCSS Modules */
export function makeStyles<T extends Record<string, CSSProperties>>(s: T): T {
  return s
}
