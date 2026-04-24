import { FC, Fragment, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

import { TextView, ProductCard } from '$app/ui'
import { stores } from '$app/stores'
import { IItem } from '$app/types'
import { EEvent, eventAppMetrica } from '$app/appMetrica'

import styles from './RelatedProducts.module.scss'

interface IProps {
  relatedIds: string[]
}

export const RelatedProducts: FC<IProps> = ({ relatedIds }) => {
  const navigate = useNavigate()
  const {
    catalogueStore: { relatedProductsModalRef, catalogueProducts },
    userStore: { userGroup },
  } = stores
  const validRelatedIds = useMemo(() => {
    return relatedIds.filter((id) => catalogueProducts[id])
  }, [relatedIds, catalogueProducts])

  const reportEvent = useCallback(
    async (title?: string) => {
      eventAppMetrica(EEvent.TakeWithProduct, { userGroup, title })
    },
    [userGroup],
  )

  const openRelatedProduct = useCallback(
    async (productId: string, title?: string) => {
      await reportEvent(title)
      void navigate(`/product/${productId}`)
    },
    [navigate, reportEvent],
  )

  const renderItem = useCallback(
    ({ item }: IItem) => (
      <ProductCard
        id={item}
        className={styles.product}
        onPress={(title) => void openRelatedProduct(item, title)}
        isOnePhoto
      />
    ),
    [openRelatedProduct],
  )

  if (!validRelatedIds.length) return null

  return (
    <div className={styles.container}>
      <TextView mb={16} textStyle={'20-700'}>
        С этим товаром берут
      </TextView>
      <div ref={relatedProductsModalRef} className={styles.flashList}>
        {validRelatedIds.map((id) => (
          <Fragment key={id}>{renderItem({ item: id })}</Fragment>
        ))}
      </div>
    </div>
  )
}
