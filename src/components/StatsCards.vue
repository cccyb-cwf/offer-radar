<template>
  <section class="stats-grid">
    <div class="stat-card">
      <span class="stat-label">总投递</span>
      <strong class="stat-value">{{ store.total }}</strong>
      <span class="stat-hint">所有记录</span>
    </div>

    <div class="stat-card">
      <span class="stat-label">进入面试</span>
      <strong class="stat-value">{{ store.interviewCount }}</strong>
      <span class="stat-hint">一面 / 二面 / HR面 / Offer</span>
    </div>

    <div class="stat-card">
      <span class="stat-label">Offer</span>
      <strong class="stat-value">{{ store.offerCount }}</strong>
      <span class="stat-hint">已拿到</span>
    </div>

    <div class="stat-card">
      <span class="stat-label">投递 → 面试</span>
      <strong class="stat-value">{{ store.interviewRate }}%</strong>
      <span class="stat-hint">转化率</span>
    </div>
  </section>
</template>

<script setup>
import { useApplicationsStore } from '../stores/applications'

const store = useApplicationsStore()
</script>
