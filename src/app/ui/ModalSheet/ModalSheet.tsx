import type { FC, ReactNode } from 'react'

import styles from './ModalSheet.module.scss'

export const ModalSheet: FC<{
  children?: ReactNode
  isOnlyChildren?: boolean
  snapPoints?: string[]
}> = ({ children }) => <div className={styles.root}>{children}</div>
