import { type CSSProperties, type FC, type ReactNode, useRef } from 'react'

import styles from './TouchableCustom.module.scss'

export const TouchableCustom: FC<{
  children?: ReactNode
  onPress?: () => void
  onLongPress?: () => void
  delayLongPress?: number
  activeOpacity?: number
  style?: CSSProperties
}> = ({ children, onPress, onLongPress, delayLongPress = 500, activeOpacity = 1, style }) => {
  const longTimer = useRef<number>(0)
  const longFired = useRef(false)

  const clearLong = (): void => {
    if (longTimer.current) {
      window.clearTimeout(longTimer.current)
      longTimer.current = 0
    }
  }

  const startLong = (): void => {
    if (!onLongPress) return
    longFired.current = false
    longTimer.current = window.setTimeout(() => {
      longFired.current = true
      onLongPress()
    }, delayLongPress)
  }

  return (
    <button
      type="button"
      className={styles.btn}
      style={{ ...style, opacity: activeOpacity }}
      onPointerDown={startLong}
      onPointerUp={clearLong}
      onPointerLeave={clearLong}
      onClick={() => {
        if (longFired.current) return
        onPress?.()
      }}
    >
      {children}
    </button>
  )
}
