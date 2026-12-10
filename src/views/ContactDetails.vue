<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { contacts } from '../contacts.js'

const route = useRoute()
const router = useRouter()

const contact = computed(() => {
  return contacts.value.find(c => c.id === Number(route.params.id))
})

function deleteContact() {
  contacts.value = contacts.value.filter(c => c.id !== contact.value.id)
  router.push('/')
}
</script>

<template>
  <div v-if="contact">
    <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
    <p>Email: {{ contact.email }}</p>
    <p>Phone: {{ contact.phone }}</p>
        <router-link class="btn" :to="'/edit/' + contact.id">Edit</router-link>
    <button class="danger" @click="deleteContact">Delete</button>
  </div>
  <p v-else>Contact not found.</p>
</template>