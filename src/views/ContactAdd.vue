<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { contacts } from '../contacts.js'

const router = useRouter()

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')

function addContact() {
  const ids = contacts.value.map(c => c.id)
  const newId = Math.max(0, ...ids) + 1

  contacts.value.push({
    id: newId,
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    phone: phone.value
  })

  router.push('/contact/' + newId)
}
</script>

<template>
  <h2>Add Contact</h2>
  <form @submit.prevent="addContact">
    <label>First name</label>
    <input v-model="firstName" type="text" required />

    <label>Last name</label>
    <input v-model="lastName" type="text" required />

    <label>Email</label>
    <input v-model="email" type="email" required />

    <label>Phone</label>
    <input v-model="phone" type="text" />

    <button type="submit">Save Contact</button>
  </form>
</template>