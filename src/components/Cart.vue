<script setup lang="ts">
import { useCartStore } from '@/stores/cart'
import CartItemCard from '@/components/CartItemCard.vue'
import CartDiscount from '@/components/CartDiscount.vue'

const cartStore = useCartStore()
</script>

<template>
  <div class="cart">
    <div v-if="cartStore.items.length === 0">
      <p>Your cart is empty</p>
    </div>
    <div v-else>
      <CartItemCard v-for="item in cartStore.items" :key="item.ref" :item="item" />

      <CartDiscount />

      <div style="margin-top: 16px; padding: 16px; border-top: 1px solid black">
        <p>Subtotal: ${{ cartStore.subtotal.toFixed(2) }}</p>
        <p v-if="cartStore.discountAmount > 0">
          Discount: -${{ cartStore.discountAmount.toFixed(2) }}
        </p>
        <p>
          <strong>Total: ${{ cartStore.totalPrice.toFixed(2) }}</strong>
        </p>
      </div>
    </div>
  </div>
</template>
