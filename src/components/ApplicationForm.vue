<template>
  <div class="modal-mask" @click.self="$emit('close')">
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-head">
        <h2>{{ initial ? '编辑投递' : '添加投递' }}</h2>
        <button class="icon-btn" type="button" aria-label="关闭" @click="$emit('close')">✕</button>
      </div>

      <form class="form" @submit.prevent="handleSubmit">
        <div class="form-grid">
          <label class="field">
            <span>公司 <em>*</em></span>
            <input v-model="form.company" type="text" placeholder="例如：腾讯" />
          </label>

          <label class="field">
            <span>岗位 <em>*</em></span>
            <input v-model="form.position" type="text" placeholder="例如：前端开发实习生" />
          </label>

          <label class="field">
            <span>渠道</span>
            <select v-model="form.channel">
              <option v-for="channel in CHANNELS" :key="channel" :value="channel">
                {{ channel }}
              </option>
            </select>
          </label>

          <label class="field">
            <span>状态</span>
            <select v-model="form.status">
              <option v-for="status in STATUSES" :key="status.value" :value="status.value">
                {{ status.value }}
              </option>
            </select>
          </label>

          <label class="field">
            <span>投递日期</span>
            <input v-model="form.date" type="date" />
          </label>

          <label class="field">
            <span>薪资 / 补贴</span>
            <input v-model="form.salary" type="text" placeholder="例如：200/天" />
          </label>

          <label class="field full">
            <span>备注</span>
            <textarea v-model="form.note" rows="3" placeholder="面试时间、联系人、感受……"></textarea>
          </label>
        </div>

        <p v-if="errorMessage" class="form-error">{{ errorMessage }}</p>

        <div class="form-actions">
          <button class="btn ghost" type="button" @click="$emit('close')">取消</button>
          <button class="btn primary" type="submit">保存</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { CHANNELS, STATUSES } from '../constants'

const props = defineProps({
  initial: { type: Object, default: null },
})

const emit = defineEmits(['submit', 'close'])

function today() {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`
}

const form = reactive({
  company: props.initial?.company ?? '',
  position: props.initial?.position ?? '',
  channel: props.initial?.channel ?? 'BOSS直聘',
  status: props.initial?.status ?? '已投递',
  date: props.initial?.date ?? today(),
  salary: props.initial?.salary ?? '',
  note: props.initial?.note ?? '',
})

const errorMessage = ref('')

function handleSubmit() {
  if (!form.company.trim() || !form.position.trim()) {
    errorMessage.value = '公司和岗位是必填的'
    return
  }

  errorMessage.value = ''
  emit('submit', { ...form })
}
</script>
