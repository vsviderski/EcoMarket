import type { FC } from 'react'

import { theme } from '$app/constants'
import type { IProduct } from '$app/types'

import styles from './AmountControl.module.scss'

export const AmountControl: FC<{ product: IProduct }> = ({ product }) => {
  const main = product.priceFormatted ?? '21 000'
  const frac = '00'
  return (
    <div className={styles.bar}>
      <div className={styles.priceBlock}>
        <span className={styles.priceMain}>{main}</span>
        <span className={styles.priceFrac}>{frac}</span>
        <span className={styles.perUnit}>за 1 шт</span>
      </div>
      <button
        type="button"
        className={styles.addBtn}
        style={{ backgroundColor: theme.primaryGreen }}
      >
        В корзину
      </button>
    </div>
  )
}
