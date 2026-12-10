import { ref, watch } from 'vue'

const saved = localStorage.getItem('contacts')

export const contacts = ref(saved ? JSON.parse(saved) : [
  { id: 1, firstName: 'Naruto', lastName: 'Uzumaki', email: 'naruto@konoha.com', phone: '613-555-0101' },
  { id: 2, firstName: 'Levi', lastName: 'Ackerman', email: 'levi@survey.corps', phone: '613-555-0102' },
  { id: 3, firstName: 'Edward', lastName: 'Elric', email: 'edward@alchemy.com', phone: '613-555-0103' },
  { id: 4, firstName: 'Tanjiro', lastName: 'Kamado', email: 'tanjiro@slayers.com', phone: '613-555-0104' },
  { id: 5, firstName: 'Satoru', lastName: 'Gojo', email: 'gojo@jujutsu.com', phone: '613-555-0105' }
])

watch(contacts, () => {
  localStorage.setItem('contacts', JSON.stringify(contacts.value))
}, { deep: true })