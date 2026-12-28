export const STATUSES = [
  { value: '已投递', color: '#2563eb', bg: '#eff6ff' },
  { value: '笔试', color: '#7c3aed', bg: '#f5f3ff' },
  { value: '一面', color: '#d97706', bg: '#fffbeb' },
  { value: '二面', color: '#d97706', bg: '#fffbeb' },
  { value: 'HR面', color: '#d97706', bg: '#fffbeb' },
  { value: 'Offer', color: '#16a34a', bg: '#f0fdf4' },
  { value: '已拒', color: '#dc2626', bg: '#fef2f2' },
]

export const STATUS_VALUES = STATUSES.map((status) => status.value)

export const CHANNELS = ['BOSS直聘', '实习僧', '牛客', '内推', '官网', '其他']

export const INTERVIEW_STATUSES = ['一面', '二面', 'HR面', 'Offer']

export function statusMeta(value) {
  return (
    STATUSES.find((status) => status.value === value) || {
      color: '#64748b',
      bg: '#f1f5f9',
    }
  )
}
