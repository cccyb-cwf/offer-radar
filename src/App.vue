<template>
  <div class="page">
    <header class="app-header">
      <div class="brand">
        <div class="logo" aria-hidden="true">OR</div>
        <div>
          <h1>OfferRadar</h1>
          <p>实习投递管理看板</p>
        </div>
      </div>

      <button class="btn primary" type="button" @click="openCreate">＋ 添加投递</button>
    </header>

    <main class="container">
      <StatsCards />

      <section class="panel list-panel">
        <div class="toolbar">
          <input
            v-model="keyword"
            class="search-input"
            type="search"
            placeholder="搜索公司或岗位"
            aria-label="搜索公司或岗位"
          />

          <select v-model="statusFilter" class="filter-select" aria-label="按状态筛选">
            <option value="">全部状态</option>
            <option v-for="status in STATUSES" :key="status.value" :value="status.value">
              {{ status.value }}
            </option>
          </select>

          <span class="result-count">共 {{ filtered.length }} 条</span>
        </div>

        <div v-if="filtered.length === 0" class="empty-state">
          <div class="empty-icon">📭</div>
          <h2>{{ store.total === 0 ? '还没有投递记录' : '没有符合条件的记录' }}</h2>
          <p v-if="store.total === 0">
            把你投出去的每一份简历都记下来，面试进度一目了然。
          </p>
          <p v-else>换个关键词或状态试试。</p>

          <div v-if="store.total === 0" class="empty-actions">
            <button class="btn primary" type="button" @click="openCreate">添加第一条投递</button>
            <button class="btn ghost" type="button" @click="store.loadDemo()">载入示例数据</button>
          </div>
        </div>

        <div v-else class="application-list">
          <ApplicationCard
            v-for="item in filtered"
            :key="item.id"
            :item="item"
            @edit="openEdit"
            @remove="handleRemove"
            @status-change="handleStatusChange"
          />
        </div>
      </section>

      <ChartsPanel />
    </main>

    <footer class="app-footer">
      <span>数据保存在你的浏览器本地（localStorage），清除浏览器数据会丢失</span>
      <a href="https://github.com/cccyb-cwf" target="_blank" rel="noreferrer">GitHub</a>
    </footer>

    <ApplicationForm
      v-if="showForm"
      :initial="editingItem"
      @close="closeForm"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import ApplicationCard from './components/ApplicationCard.vue'
import ApplicationForm from './components/ApplicationForm.vue'
import ChartsPanel from './components/ChartsPanel.vue'
import StatsCards from './components/StatsCards.vue'
import { STATUSES } from './constants'
import { useApplicationsStore } from './stores/applications'

const store = useApplicationsStore()

const keyword = ref('')
const statusFilter = ref('')

const showForm = ref(false)
const editingItem = ref(null)

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()

  return store.items.filter((item) => {
    const company = (item.company || '').toLowerCase()
    const position = (item.position || '').toLowerCase()

    const matchStatus = !statusFilter.value || item.status === statusFilter.value
    const matchKeyword = !kw || company.includes(kw) || position.includes(kw)

    return matchStatus && matchKeyword
  })
})

function openCreate() {
  editingItem.value = null
  showForm.value = true
}

function openEdit(item) {
  editingItem.value = item
  showForm.value = true
}

function closeForm() {
  showForm.value = false
  editingItem.value = null
}

function handleSubmit(payload) {
  if (editingItem.value) {
    store.update(editingItem.value.id, payload)
  } else {
    store.add(payload)
  }

  closeForm()
}

function handleStatusChange(id, status) {
  store.updateStatus(id, status)
}

function handleRemove(item) {
  if (window.confirm(`确定删除「${item.company} · ${item.position}」吗？`)) {
    store.remove(item.id)
  }
}
</script>
