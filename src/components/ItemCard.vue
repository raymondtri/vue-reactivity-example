<script setup lang="ts">
import { onMounted } from 'vue'
import type { Item } from '@/types/item'
import { useCartStore } from '@/stores/cart'
import { itemViewedBus } from '@/events/item'
import { useOutOfStock } from '@/composables/useOutOfStock'

const props = defineProps<{
  item: Item
}>()

const cartStore = useCartStore()

useOutOfStock(() => props.item)

function handleBuy() {
  cartStore.addItem(props.item)
}

onMounted(() => {
  itemViewedBus.emit(props.item)
})
</script>

<template>
  <div class="item" style="border: 1px solid black; padding: 16px; margin: 8px">
    <p>{{ item.name }}</p>
    <p>${{ item.price.toFixed(2) }}</p>
    <button @click="handleBuy">Buy</button>
  </div>
</template>
