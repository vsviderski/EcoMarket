import type { CSSProperties, FC } from 'react'

import { stores } from '$app/stores'

import styles from './ProductCard.module.scss'

export const ProductCard: FC<{
  id: string
  style?: CSSProperties
  className?: string
  onPress?: (title?: string) => void | Promise<void>
  isOnePhoto?: boolean
}> = ({ id, style, className, onPress, isOnePhoto }) => {
  const p = stores.catalogueStore.catalogueProducts[id]
  const cover = isOnePhoto ? p?.images?.[0]?.url : undefined
  return (
    <button
      type="button"
      className={[styles.card, isOnePhoto && styles.cardWithPhoto, className].filter(Boolean).join(' ')}
      style={style}
      onClick={() => {
        void onPress?.(p?.title)
      }}
    >
      {cover ? (
        <img className={styles.image} src={cover} alt={p?.title ?? id} />
      ) : null}
      <span className={styles.title}>
        <span className={styles.titleClamp}>{p?.title ?? id}</span>
      </span>
    </button>
  )
}
