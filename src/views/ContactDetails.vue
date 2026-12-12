<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getContactById, getContacts, saveContacts } from '../utils/contacts'

const route = useRoute()
const router = useRouter()

const contact = ref(getContactById(route.params.id))

// Delete contact
function deleteContact() {
  const confirmDelete = confirm(
    `Are you sure you want to delete ${contact.value.firstName} ${contact.value.lastName}?`
  )

  if (confirmDelete) {
    const contacts = getContacts()

    const updatedContacts = contacts.filter(
      item => item.id !== contact.value.id
    )

    saveContacts(updatedContacts)

    router.push('/')
  }
}
</script>

<template>
  <main class="details-page">

    <RouterLink to="/" class="back-button">
      ← Back to Contacts
    </RouterLink>

    <section v-if="contact" class="details-card">

      <div class="details-header">

        <div class="details-avatar">
          {{ contact.firstName.charAt(0) }}{{ contact.lastName.charAt(0) }}
        </div>

        <div>
          <h1>{{ contact.firstName }} {{ contact.lastName }}</h1>
          <p>{{ contact.company || 'No company provided' }}</p>
        </div>

      </div>

      <div class="details-content">

        <h2>Contact Information</h2>

        <div class="detail-item">
          <span>Email</span>
          <p>{{ contact.email || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <span>Phone</span>
          <p>{{ contact.phone || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <span>Company</span>
          <p>{{ contact.company || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <span>Address</span>
          <p>{{ contact.address || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <span>Notes</span>
          <p>{{ contact.notes || 'No notes available' }}</p>
        </div>

      </div>

      <div class="details-actions">

        <RouterLink
          :to="`/edit/${contact.id}`"
          class="edit-button"
        >
          Edit Contact
        </RouterLink>

        <button
          @click="deleteContact"
          class="delete-button"
        >
          Delete Contact
        </button>

      </div>

    </section>

    <section v-else class="empty-state">
      <h2>Contact not found</h2>
      <RouterLink to="/">Return to Contacts</RouterLink>
    </section>

  </main>
</template>