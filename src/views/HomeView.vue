<script setup>
import { ref, computed } from 'vue'
import { getContacts } from '../utils/contacts'

const contacts = ref(getContacts())
const searchQuery = ref('')

// Search and sort contacts alphabetically
const filteredContacts = computed(() => {
  return contacts.value
    .filter(contact => {
      const firstName = contact.firstName.toLowerCase()
      const lastName = contact.lastName.toLowerCase()
      const search = searchQuery.value.toLowerCase()

      return firstName.includes(search) ||
             lastName.includes(search)
    })
    .sort((a, b) =>
      a.lastName.localeCompare(b.lastName)
    )
})
</script>

<template>
  <main class="contact-page">

    <header class="page-header">
      <div>
        <h1>My Contacts</h1>
        <p>Manage your personal contacts in one place.</p>
      </div>

      <RouterLink to="/add" class="add-button">
        + Add Contact
      </RouterLink>
    </header>

    <section class="contact-container">

      <div class="contact-toolbar">
        <div>
          <h2>All Contacts</h2>
          <p>{{ filteredContacts.length }} contacts found</p>
        </div>

        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by first or last name..."
          class="search-input"
        />
      </div>

      <div v-if="filteredContacts.length > 0" class="contact-list">

        <RouterLink
          v-for="contact in filteredContacts"
          :key="contact.id"
          :to="`/contact/${contact.id}`"
          class="contact-card"
        >
          <div class="contact-avatar">
            {{ contact.firstName.charAt(0) }}{{ contact.lastName.charAt(0) }}
          </div>

          <div class="contact-info">
            <h3>{{ contact.firstName }} {{ contact.lastName }}</h3>
            <p>{{ contact.email }}</p>
          </div>

          <span class="contact-arrow">→</span>
        </RouterLink>

      </div>

      <div v-else class="empty-state">
        <h3>No contacts found</h3>
        <p>Try another search or add a new contact.</p>
      </div>

    </section>

  </main>
</template>