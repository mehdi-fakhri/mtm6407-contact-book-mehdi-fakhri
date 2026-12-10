<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { contacts } from '../contacts.js'

const router = useRouter()
const form = ref({ firstName: '', lastName: '', email: '', phone: '' })

function addContact() {
  const id = Date.now()
  contacts.value.push({ id: id, ...form.value })
  router.push('/contact/' + id)
}
</script>

<template>
  <h2>Add Contact</h2>
  <form @submit.prevent="addContact">
    <label>First name</label>
    <input v-model="form.firstName" required />
    <label>Last name</label>
    <input v-model="form.lastName" required />
    <label>Email</label>
    <input v-model="form.email" type="email" required />
    <label>Phone</label>
    <input v-model="form.phone" />
    <button type="submit">Save Contact</button>
  </form>
</template>