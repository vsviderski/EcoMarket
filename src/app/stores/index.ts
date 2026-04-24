import { action, makeObservable, observable } from 'mobx'
import type { RefObject } from 'react'
import { createRef } from 'react'

import type { IProduct } from '$app/types'

type Tag = { key: string; title: string; background: string }

class CatalogueStore {
  catalogueProducts: Record<string, IProduct> = {}
  productScrollViewRef: RefObject<HTMLDivElement> = createRef<HTMLDivElement>()
  relatedProductsModalRef: RefObject<HTMLDivElement> = createRef<HTMLDivElement>()

  constructor() {
    makeObservable(this, {
      catalogueProducts: observable,
    })
  }

  getProductStore = (id: string): { product: { value: IProduct | undefined } } => {
    return {
      product: { value: this.catalogueProducts[id] },
    }
  }

  getTagsData = (product: IProduct | undefined): Tag[] => {
    if (!product) {
      return []
    }
    const fromProduct = (product as IProduct & { tags?: Tag[] }).tags
    if (fromProduct?.length) {
      return fromProduct
    }
    return [
      { key: 'sugar', title: 'Без сахара', background: '#FFE4D6' },
      { key: 'lactose', title: 'Без лактозы', background: '#E8E0F5' },
      { key: 'halal', title: 'Халяль', background: '#E8F5E0' },
      { key: 'frozen', title: 'Заморозка', background: '#D6EAF8' },
    ]
  }

  openProduct = async (id: string, _flag: boolean, _mode: string): Promise<void> => {
    /* В RN — навигация по варианту товара; на вебе без полного роутера оставляем пустым. */
    void id
  }
}

class UserStore {
  userGroup = 'default'
  favoriteIds: string[] = []

  constructor() {
    makeObservable(this, {
      userGroup: observable,
      favoriteIds: observable,
    })
  }

  getIsFavorite = (id: string): boolean => {
    return this.favoriteIds.includes(id)
  }

  toggleFavoriteProduct = action((product: IProduct): void => {
    const id = product.id
    const idx = this.favoriteIds.indexOf(id)
    if (idx >= 0) {
      this.favoriteIds.splice(idx, 1)
    } else {
      this.favoriteIds.push(id)
    }
  })
}

export const stores = {
  catalogueStore: new CatalogueStore(),
  userStore: new UserStore(),
}

export type { Tag }
