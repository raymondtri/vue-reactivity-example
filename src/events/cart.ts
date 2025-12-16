import { useEventBus } from '@vueuse/core'
import type { CartItem } from '@/types/item'
import type { Code } from '@/types/code'

export const cartItemAddedBus = useEventBus<CartItem>('cart-item-added')
export const cartItemRemovedBus = useEventBus<CartItem>('cart-item-removed')
export const cartItemQuantityUpdatedBus = useEventBus<CartItem>('cart-item-quantity-updated')
export const discountCodeAppliedBus = useEventBus<Code>('discount-code-applied')
export const discountCodeRemovedBus = useEventBus<Code>('discount-code-removed')
