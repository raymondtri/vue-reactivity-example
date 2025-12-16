import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { uuidv7 } from 'uuidv7'
import type { Item, CartItem } from '@/types/item'
import type { Code } from '@/types/code'
import { CodeType } from '@/types/code'
import {
  cartItemAddedBus,
  cartItemRemovedBus,
  cartItemQuantityUpdatedBus,
  discountCodeAppliedBus,
  discountCodeRemovedBus,
} from '@/events/cart'

export const useCartStore = defineStore('cart', () => {
  /*
   *
   * We use a getter/action system here so that we can more directly integrate with the event bus
   * The event bus can be used for everything from google analytics to updating UI elements outside of the cart
   *
   */

  const _items = ref<CartItem[]>([])
  const _discountCodes = ref<Code[]>([])

  const items = computed(() => _items.value)

  const discountCodes = computed(() => _discountCodes.value)

  const subtotal = computed(() =>
    _items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )

  const discountAmount = computed(() => {
    if (_discountCodes.value.length === 0) return 0

    // Sort by priority (high to low) and apply discounts sequentially
    // This would need to be confirmed with stakeholders if there's another intended behavior
    // But by slotting in a priority field we can handle this pretty easily at runtime without ever needing a redeploy
    const sortedCodes = [..._discountCodes.value].sort((a, b) => b.priority - a.priority)

    let remaining = subtotal.value
    let totalDiscount = 0

    for (const code of sortedCodes) {
      let discount = 0
      switch (code.type) {
        case CodeType.Percentage:
          discount = remaining * (code.discount / 100)
          break
        case CodeType.FixedAmount:
          discount = Math.min(code.discount, remaining)
          break
      }
      totalDiscount += discount
      remaining -= discount
    }

    return totalDiscount
  })

  const totalPrice = computed(() => subtotal.value - discountAmount.value)

  const itemCount = computed(() => _items.value.reduce((sum, item) => sum + item.quantity, 0))

  function addItem(item: Item) {
    const existingItem = _items.value.find((i) => i.id === item.id)
    if (existingItem) {
      existingItem.quantity++
      cartItemQuantityUpdatedBus.emit(existingItem)
    } else {
      const cartItem: CartItem = {
        ...item,
        quantity: 1,
        ref: uuidv7(),
      }
      _items.value.push(cartItem)
      cartItemAddedBus.emit(cartItem)
    }
  }

  function removeItem(itemRef: string) {
    const index = _items.value.findIndex((item) => item.ref === itemRef)
    if (index !== -1) {
      const removedItem = _items.value[index]
      _items.value.splice(index, 1)
      cartItemRemovedBus.emit(removedItem)
    }
  }

  function updateQuantity(itemRef: string, quantity: number) {
    const item = _items.value.find((item) => item.ref === itemRef)
    if (item && quantity > 0) {
      item.quantity = quantity
      cartItemQuantityUpdatedBus.emit(item)
    } else if (item && quantity <= 0) {
      removeItem(itemRef)
    }
  }

  function incrementQuantity(itemRef: string) {
    const item = _items.value.find((item) => item.ref === itemRef)
    if (item) {
      item.quantity++
      cartItemQuantityUpdatedBus.emit(item)
    }
  }

  function decrementQuantity(itemRef: string) {
    const item = _items.value.find((item) => item.ref === itemRef)
    if (item && item.quantity > 1) {
      item.quantity--
      cartItemQuantityUpdatedBus.emit(item)
    } else if (item) {
      removeItem(itemRef)
    }
  }

  function applyDiscountCode(code: Code) {
    // Check if code is already applied
    const exists = _discountCodes.value.some((c) => c.code === code.code)
    if (!exists) {
      _discountCodes.value.push(code)
      discountCodeAppliedBus.emit(code)
    }
  }

  function removeDiscountCode(codeString: string) {
    const index = _discountCodes.value.findIndex((c) => c.code === codeString)
    if (index !== -1) {
      const removedCode = _discountCodes.value[index]
      _discountCodes.value.splice(index, 1)
      discountCodeRemovedBus.emit(removedCode)
    }
  }

  function clearDiscountCodes() {
    _discountCodes.value.forEach((code) => discountCodeRemovedBus.emit(code))
    _discountCodes.value = []
  }

  return {
    items,
    discountCodes,
    subtotal,
    discountAmount,
    totalPrice,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    applyDiscountCode,
    removeDiscountCode,
    clearDiscountCodes,
  }
})
