import { FC, useCallback, useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { computed } from 'mobx'

import {
  AmountControl,
  ModalSheet,
  ProductVariations,
  SvgIcon,
  TextView,
  TouchableCustom,
} from '$app/ui'
import { stores } from '$app/stores'
import { circle, getWeight } from '$app/utils'
import { theme } from '$app/constants'
import { EEvent, eventAppMetrica } from '$app/appMetrica'

import { Description, EnergyNutritional, ProductPhotos, RelatedProducts } from './components'
import styles from './ProductModal.module.scss'
import { AppNavigator, EModalsStack, Stacks, useModalRoute } from '$app/navigation'

interface IProps {
  id: string
  isHideAddBtn?: boolean
}

export const ProductModal: FC = observer(() => {
  const {
    catalogueStore: {
      getProductStore,
      getTagsData,
      productScrollViewRef,
      catalogueProducts,
      openProduct,
    },
    userStore: { toggleFavoriteProduct, getIsFavorite, userGroup },
  } = stores
  const params = useModalRoute() as IProps
  const productStore = computed(() => getProductStore(params.id)).get()
  const product = productStore?.product.value
  const tagsToRender = getTagsData(product)
  const isFavorite = getIsFavorite(params.id)
  const edZim = catalogueProducts?.[params.id]?.ed_izm || product?.ed_izm || ''

  const renderTags = useMemo(() => {
    return (
      <div className={styles.containerTags}>
        {tagsToRender.map((tag) => (
          <div key={tag.key} className={styles.wrapTag} style={{ backgroundColor: tag.background }}>
            <TextView textStyle={'14-500'} lh={14}>
              {tag.title}
            </TextView>
          </div>
        ))}
      </div>
    )
  }, [tagsToRender])

  const handleLike = useCallback(() => {
    if (!product) return
    toggleFavoriteProduct(product)
  }, [product])

  const openDebugCode = useCallback(() => {
    AppNavigator.push(Stacks.ModalsStack, { screen: EModalsStack.DebugCodeModal })
  }, [])

  const onShare = useCallback(async (): Promise<void> => {
    if (!product) return
    const shareOptions = {
      subject: 'Поделиться продуктом',
      title: 'Поделиться продуктом',
      message: `${product?.title}\nПосмотреть подробнее можно:\nНа сайте https://ecomarket.ru/${product?.url}\nВ мобильном приложении: https://4392310.redirect.appmetrica.yandex.com/ecomarket.ru/Product/${params.id}?appmetrica_tracking_id=317602437802290453&id=${params.id}`,
    }
    try {
      if (navigator.share) {
        await navigator.share({ title: shareOptions.title, text: shareOptions.message })
      } else {
        await navigator.clipboard.writeText(shareOptions.message)
        window.alert('Текст скопирован в буфер обмена')
      }
      eventAppMetrica(EEvent.ShareProduct, { userGroup })
    } catch (e) {
      console.log(e)
    }
  }, [params.id, userGroup])

  const handleSelectVariation = useCallback(async (id: string) => {
    await openProduct(id, false, 'navigate')
  }, [])

  if (!product) return null

  return (
    <ModalSheet isOnlyChildren snapPoints={['100%']}>
      <div>
        <div
          key={params.id}
          ref={productScrollViewRef}
          className={styles.scroll}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className={styles.photoSection}>
            {product?.availableones > 0 && (
              <div className={styles.wrapBtn}>
                <TouchableCustom style={circle(40, theme.KTIconsBg)} onPress={handleLike}>
                  <SvgIcon
                    icon={'Heart'}
                    fill={isFavorite ? theme.errorRed : undefined}
                    stroke={isFavorite ? theme.errorRed : theme.darkIcons}
                    size={22}
                  />
                </TouchableCustom>
                <TouchableCustom style={circle(40, theme.KTIconsBg)} onPress={onShare}>
                  <SvgIcon icon={'Share'} fill={theme.darkIcons} size={22} />
                </TouchableCustom>
              </div>
            )}
            <ProductPhotos images={product.images} />
          </div>
          <div className={styles.container}>
            <TouchableCustom delayLongPress={5000} onLongPress={openDebugCode} activeOpacity={1}>
              <TextView textStyle={'20-700'}>{product.title?.trim()}</TextView>
            </TouchableCustom>

            <div className={styles.wrapTitle}>
              <TextView textStyle={'14-700'} color={theme.gray07} mt={4}>
                {getWeight(product.weight, edZim)}
              </TextView>
              {renderTags}
            </div>
            <ProductVariations productId={params.id} onPress={handleSelectVariation} />
            <Description
              storage={product.storage}
              composition={product.composition}
              shortDescription={product.short_description}
            />
            <EnergyNutritional
              cal={product.calories_amount}
              prot={product.bel_amount}
              fats={product.fats_amount}
              carb={product.ugl_amount}
            />
          </div>
          <RelatedProducts relatedIds={product.related} />
        </div>
        {!params?.isHideAddBtn && <AmountControl product={product} />}
      </div>
    </ModalSheet>
  )
})
