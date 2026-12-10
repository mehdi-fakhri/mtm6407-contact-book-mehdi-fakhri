<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { contacts } from '../contacts.js'

const route = useRoute()
const router = useRouter()

const id = Number(route.params.id)
const contact = contacts.value.find(c => c.id === id)

const form = ref({ ...contact })

function updateContact() {
  const index = contacts.value.findIndex(c => c.id === id)
  contacts.value[index] = { ...form.value }
  router.push('/contact/' + id)
}
</script>

<template>
  <div v-if="contact">
    <h2>Edit Contact</h2>
    <form @submit.prevent="updateContact">
      <label>First name</label>
      <input v-model="form.firstName" type="text" required />

      <label>Last name</label>
      <input v-model="form.lastName" type="text" required />

      <label>Email</label>
      <input v-model="form.email" type="email" required />

      <label>Phone</label>
      <input v-model="form.phone" type="text" />

      <button type="submit">Update Contact</button>
    </form>
  </div>
  <p v-else>Contact not found.</p>
</template>