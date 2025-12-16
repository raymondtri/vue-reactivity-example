import { useEventBus } from '@vueuse/core'
import type { Item } from '@/types/item'

export const itemViewedBus = useEventBus<Item>('item-viewed')
export const itemOutOfStockBus = useEventBus<Item>('item-out-of-stock')
