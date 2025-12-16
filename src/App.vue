<script setup lang="ts">
import type { Item } from '@/types/item'
import ItemCard from '@/components/ItemCard.vue'
import Cart from '@/components/Cart.vue'
import Controls from '@/components/Controls.vue'
import { useCartStore } from '@/stores/cart'

const items: Item[] = [
  { id: 1, name: 'Shampoo', price: 24.99 },
  { id: 2, name: 'Conditioner', price: 24.99 },
  { id: 3, name: 'Hair Color', price: 34.99 },
  { id: 4, name: 'Styling Serum', price: 19.99 },
]

const cartStore = useCartStore()
</script>

<template>
  <h1>Shop</h1>
  <div style="display: flex; flex-wrap: wrap">
    <ItemCard v-for="item in items" :key="item.id" :item="item" />
  </div>
  <hr />
  <h1>Cart ({{ cartStore.itemCount }})</h1>
  <Cart />
  <hr />
  <h1>Controls</h1>
  <Controls :items="items" />
  <p>Open your devtools console to see console notifications</p>
</template>

<style scoped></style>
