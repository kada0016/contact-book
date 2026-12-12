<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getContactById, getContacts, saveContacts } from '../utils/contacts'

const route = useRoute()
const router = useRouter()

// Find the existing contact
const existingContact = getContactById(route.params.id)

if (!existingContact) {
  router.replace('/')
}

const editedContact = reactive({
  firstName: existingContact?.firstName || '',
  lastName: existingContact?.lastName || '',
  email: existingContact?.email || '',
  phone: existingContact?.phone || '',
  company: existingContact?.company || '',
  address: existingContact?.address || '',
  notes: existingContact?.notes || ''
})

// Update contact
function updateContact() {
  const contacts = getContacts()

  const updatedContacts = contacts.map(contact => {
    if (contact.id === route.params.id) {
      return {
        ...contact,
        ...editedContact
      }
    }

    return contact
  })

  saveContacts(updatedContacts)

  router.push(`/contact/${route.params.id}`)
}
</script>

<template>
  <main class="form-page">

    <RouterLink to="/" class="back-button">
      ← Back to Contacts
    </RouterLink>

    <section class="form-card">

      <div class="form-header">
        <h1>Edit Contact</h1>
        <p>Update the contact information below.</p>
      </div>

      <form @submit.prevent="updateContact">

        <div class="form-grid">

          <div class="form-group">
            <label>First Name *</label>
            <input
              v-model.trim="editedContact.firstName"
              type="text"
              required
            />
          </div>

          <div class="form-group">
            <label>Last Name *</label>
            <input
              v-model.trim="editedContact.lastName"
              type="text"
              required
            />
          </div>

          <div class="form-group">
            <label>Email *</label>
            <input
              v-model.trim="editedContact.email"
              type="email"
              required
            />
          </div>

          <div class="form-group">
            <label>Phone Number</label>
            <input
              v-model.trim="editedContact.phone"
              type="tel"
            />
          </div>

          <div class="form-group">
            <label>Company</label>
            <input
              v-model.trim="editedContact.company"
              type="text"
            />
          </div>

          <div class="form-group">
            <label>Address</label>
            <input
              v-model.trim="editedContact.address"
              type="text"
            />
          </div>

        </div>

        <div class="form-group">
          <label>Notes</label>
          <textarea
            v-model.trim="editedContact.notes"
            rows="4"
          ></textarea>
        </div>

        <div class="form-actions">

          <RouterLink
            :to="`/contact/${route.params.id}`"
            class="cancel-button"
          >
            Cancel
          </RouterLink>

          <button type="submit" class="save-button">
            Update Contact
          </button>

        </div>

      </form>

    </section>

  </main>
</template>