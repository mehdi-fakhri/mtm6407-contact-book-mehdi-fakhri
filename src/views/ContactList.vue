<script setup>
import { ref } from 'vue'
import { contacts } from '../contacts.js'

const search = ref('')

function showContacts() {
  const text = search.value.toLowerCase()
  return contacts.value
    .filter(c => (c.firstName + ' ' + c.lastName).toLowerCase().includes(text))
    .sort((a, b) => a.lastName.localeCompare(b.lastName))
}
</script>

<template>
  <h2>All Contacts</h2>
  <input v-model="search" placeholder="Search by first or last name" />
  <ul>
    <li v-for="contact in showContacts()" :key="contact.id">
      <router-link :to="'/contact/' + contact.id">
        {{ contact.lastName }}, {{ contact.firstName }}
      </router-link>
    </li>
  </ul>
  <p v-if="showContacts().length === 0">No contacts found.</p>
</template>