<script setup lang="ts">
import type { CartItem } from '@/types/item'
import { useCartStore } from '@/stores/cart'
import { useOutOfStock } from '@/composables/useOutOfStock'

const props = defineProps<{
  item: CartItem
}>()

const cartStore = useCartStore()

useOutOfStock(
  () => props.item,
  () => {
    cartStore.removeItem(props.item.ref)
  },
)

function handleIncrement() {
  cartStore.incrementQuantity(props.item.ref)
}

function handleDecrement() {
  cartStore.decrementQuantity(props.item.ref)
}

function handleRemove() {
  cartStore.removeItem(props.item.ref)
}

// If you had an inventory system hooked up, you could also disable the increment button if the item quantity is > available but that could also be a scraping / security risk
</script>

<template>
  <div
    class="cart-item"
    style="
      border: 1px solid black;
      padding: 16px;
      margin: 8px;
      display: flex;
      align-items: center;
      gap: 16px;
    "
  >
    <p style="flex: 1">{{ item.name }}</p>
    <p>${{ item.price.toFixed(2) }}</p>
    <div style="display: flex; align-items: center; gap: 8px">
      <button @click="handleDecrement" :disabled="item.quantity <= 1">-</button>
      <span>{{ item.quantity }}</span>
      <button @click="handleIncrement">+</button>
    </div>
    <p>${{ (item.price * item.quantity).toFixed(2) }}</p>
    <button @click="handleRemove">Remove</button>
  </div>
</template>
