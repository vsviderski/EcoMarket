import type { FC } from 'react'

import { theme } from '$app/constants'
import { TextView } from '$app/ui'

import styles from './Description.module.scss'

interface IProps {
  storage: string
  composition: string
  shortDescription: string
}

export const Description: FC<IProps> = ({ storage, composition, shortDescription }) => {
  if (!storage && !composition && !shortDescription) return null

  return (
    <div className={styles.container}>
      {!!shortDescription && (
        <div className={styles.block}>
          <TextView textStyle={'15-700'} color={theme.black02}>
            Описание товара
          </TextView>
          <TextView textStyle={'14-400'}>{shortDescription?.trim()}</TextView>
        </div>
      )}
      {!!storage && (
        <div className={styles.block}>
          <TextView textStyle={'15-700'} color={theme.black02}>
            Условия хранения
          </TextView>
          <TextView textStyle={'14-400'}>{storage?.trim()}</TextView>
        </div>
      )}
      {!!composition && (
        <div className={styles.block}>
          <TextView textStyle={'15-700'} color={theme.black02}>
            Состав
          </TextView>
          <TextView textStyle={'14-400'}>{composition?.trim()}</TextView>
        </div>
      )}
    </div>
  )
}
