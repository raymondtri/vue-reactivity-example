import { onMounted, onUnmounted } from 'vue'
import type { Item } from '@/types/item'
import { itemOutOfStockBus } from '@/events/item'

export function useOutOfStock(item: () => Item, onOutOfStock?: () => void) {
  let unsubscribe: (() => void) | undefined

  // TODO: Prompt for a mailing list subscription as to when the item will be back in stock?
  const handleOutOfStock = (outOfStockItem: Item) => {
    if (outOfStockItem.id === item().id) {
      // it would be better to have a whole separate system for firing this notification to deduplicate it if it's thrown twice, but this is already out of scope of the assignment, just wanted to give an example
      console.log(`We're sorry, but "${outOfStockItem.name}" is now out of stock!`)
      onOutOfStock?.()
    }
  }

  onMounted(() => {
    unsubscribe = itemOutOfStockBus.on(handleOutOfStock)
  })

  onUnmounted(() => {
    unsubscribe?.()
  })
}
