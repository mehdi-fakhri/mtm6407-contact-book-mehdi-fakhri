<script setup>
</script>

<template>
  <header>
    <h1>Contact Book</h1>
    <nav>
      <router-link to="/">All Contacts</router-link>
      <router-link to="/add">Add Contact</router-link>
    </nav>
  </header>
  <main>
    <router-view />
  </main>
</template>