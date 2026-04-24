import type { FC } from 'react'

/** В RN — варианты SKU; для веба оставлено пустым (тяжёлая интеграция каталога). */
export const ProductVariations: FC<{
  productId: string
  onPress: (id: string) => void | Promise<void>
}> = () => null
