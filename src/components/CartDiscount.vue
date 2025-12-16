<script setup lang="ts">
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { CodeType } from '@/types/code'
import type { Code } from '@/types/code'

const cartStore = useCartStore()
const codeInput = ref('')

const validCodes: Code[] = [
  { code: 'SAVE15', type: CodeType.Percentage, discount: 15, priority: 2 },
  { code: 'SAVE10', type: CodeType.FixedAmount, discount: 10, priority: 1 },
]

function handleApplyCode() {
  const code = validCodes.find((c) => c.code.toUpperCase() === codeInput.value.toUpperCase())
  if (code) {
    cartStore.applyDiscountCode(code)
    codeInput.value = ''
  }
}

function handleRemoveCode(codeString: string) {
  cartStore.removeDiscountCode(codeString)
}
</script>

<template>
  <div style="margin: 16px 8px">
    <div style="display: flex; gap: 8px">
      <input
        v-model="codeInput"
        type="text"
        placeholder="Enter discount code"
        @keyup.enter="handleApplyCode"
      />
      <button @click="handleApplyCode">Apply</button>
    </div>

    <div v-if="cartStore.discountCodes.length > 0" style="margin-top: 8px">
      <p>Applied codes:</p>
      <div
        v-for="code in cartStore.discountCodes"
        :key="code.code"
        style="display: flex; align-items: center; gap: 8px"
      >
        <span
          >{{ code.code }} ({{
            code.type === CodeType.Percentage ? `${code.discount}%` : `$${code.discount}`
          }})</span
        >
        <button @click="handleRemoveCode(code.code)">×</button>
      </div>
    </div>
  </div>
</template>
