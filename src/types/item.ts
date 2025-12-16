export type Item = {
  id: number
  name: string
  price: number
}

export type CartItem = Item & {
  quantity: number
  ref: string
}
