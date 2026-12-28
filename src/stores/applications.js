import { defineStore } from 'pinia'
import { INTERVIEW_STATUSES } from '../constants'

const STORAGE_KEY = 'offer-radar:applications:v1'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter((item) => item && typeof item === 'object')
  } catch (error) {
    console.warn('读取本地数据失败：', error)
    return []
  }
}

function saveToStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    console.warn('保存本地数据失败：', error)
  }
}

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

function formatDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`
}

export const useApplicationsStore = defineStore('applications', {
  state: () => ({
    items: loadFromStorage(),
  }),

  getters: {
    total: (state) => state.items.length,

    interviewCount: (state) =>
      state.items.filter((item) => INTERVIEW_STATUSES.includes(item.status)).length,

    offerCount: (state) => state.items.filter((item) => item.status === 'Offer').length,

    interviewRate() {
      if (this.total === 0) return 0
      return Math.round((this.interviewCount / this.total) * 100)
    },
  },

  actions: {
    persist() {
      saveToStorage(this.items)
    },

    add(form) {
      this.items.unshift({
        id: createId(),
        company: form.company.trim(),
        position: form.position.trim(),
        channel: form.channel,
        status: form.status,
        date: form.date,
        salary: form.salary ? form.salary.trim() : '',
        note: form.note ? form.note.trim() : '',
        createdAt: Date.now(),
      })
      this.persist()
    },

    update(id, form) {
      const target = this.items.find((item) => item.id === id)
      if (!target) return

      Object.assign(target, {
        company: form.company.trim(),
        position: form.position.trim(),
        channel: form.channel,
        status: form.status,
        date: form.date,
        salary: form.salary ? form.salary.trim() : '',
        note: form.note ? form.note.trim() : '',
      })
      this.persist()
    },

    updateStatus(id, status) {
      const target = this.items.find((item) => item.id === id)
      if (!target) return

      target.status = status
      this.persist()
    },

    remove(id) {
      this.items = this.items.filter((item) => item.id !== id)
      this.persist()
    },

    loadDemo() {
      const today = new Date()

      const day = (offset) => {
        const date = new Date(today)
        date.setDate(date.getDate() - offset)
        return formatDate(date)
      }

      const demo = [
        {
          company: '腾讯',
          position: '前端开发实习生',
          channel: '官网',
          status: '二面',
          date: day(3),
          salary: '200/天',
          note: '一面过了，等二面结果',
        },
        {
          company: '字节跳动',
          position: '前端开发实习生',
          channel: '内推',
          status: '一面',
          date: day(5),
          salary: '250/天',
          note: '内推人：学长',
        },
        {
          company: '大疆',
          position: 'Web 前端实习生',
          channel: 'BOSS直聘',
          status: '已投递',
          date: day(2),
          salary: '面议',
          note: '',
        },
        {
          company: 'Shopee',
          position: '前端实习生',
          channel: '实习僧',
          status: '已拒',
          date: day(10),
          salary: '',
          note: '简历没过',
        },
        {
          company: '某创业公司',
          position: '前端实习生',
          channel: 'BOSS直聘',
          status: 'Offer',
          date: day(14),
          salary: '180/天',
          note: '可转正，先拿一个保底',
        },
        {
          company: '平安科技',
          position: '前端开发实习生',
          channel: '牛客',
          status: '笔试',
          date: day(7),
          salary: '',
          note: '周五笔试',
        },
      ]

      this.items = demo.map((item) => ({
        ...item,
        id: createId() + Math.random().toString(36).slice(2, 6),
        createdAt: Date.now(),
      }))
      this.persist()
    },
  },
})
