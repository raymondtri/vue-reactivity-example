<script setup lang="ts">
import type { Item } from '@/types/item'
import { itemOutOfStockBus } from '@/events/item'

const props = defineProps<{
  items: Item[]
}>()

function handleOutOfStock(item: Item) {
  itemOutOfStockBus.emit(item)
}
</script>

<template>
  <div>
    <p>Mark item as out of stock:</p>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button v-for="item in items" :key="item.id" @click="handleOutOfStock(item)">
        {{ item.name }}
      </button>
    </div>
  </div>
</template>
