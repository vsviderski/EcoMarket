export interface IItem {
  item: string
}

export interface IProduct {
  id: string
  title: string
  weight: string
  ed_izm: string
  short_description: string
  storage: string
  composition: string
  calories_amount: string
  bel_amount: string
  fats_amount: string
  ugl_amount: string
  related: string[]
  availableones: number
  url: string
  images: import('../services').IProductImage[]
  /** Цена для нижней панели (в веб-заглушке) */
  priceFormatted?: string
}
