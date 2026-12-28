<template>
  <article class="application-card">
    <div class="card-main">
      <div class="card-heading">
        <h3 class="company">{{ item.company }}</h3>
        <span class="status-badge" :style="badgeStyle">{{ item.status }}</span>
      </div>

      <p class="position">{{ item.position }}</p>

      <div class="meta">
        <span class="meta-item">渠道 · {{ item.channel }}</span>
        <span class="meta-item">投递 · {{ item.date }}</span>
        <span v-if="item.salary" class="meta-item">薪资 · {{ item.salary }}</span>
      </div>

      <p v-if="item.note" class="note">{{ item.note }}</p>
    </div>

    <div class="card-actions">
      <select
        class="status-select"
        :value="item.status"
        aria-label="修改状态"
        @change="$emit('status-change', item.id, $event.target.value)"
      >
        <option v-for="status in STATUSES" :key="status.value" :value="status.value">
          {{ status.value }}
        </option>
      </select>

      <button class="btn ghost small" type="button" @click="$emit('edit', item)">编辑</button>
      <button class="btn ghost small danger" type="button" @click="$emit('remove', item)">
        删除
      </button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { STATUSES, statusMeta } from '../constants'

const props = defineProps({
  item: { type: Object, required: true },
})

defineEmits(['edit', 'remove', 'status-change'])

const badgeStyle = computed(() => {
  const meta = statusMeta(props.item.status)
  return { color: meta.color, backgroundColor: meta.bg }
})
</script>
