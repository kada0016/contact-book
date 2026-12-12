<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { getContacts, saveContacts } from '../utils/contacts'

const router = useRouter()

const newContact = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  address: '',
  notes: ''
})

function addContact() {
  const contacts = getContacts()

  const contact = {
    id: crypto.randomUUID(),
    ...newContact
  }

  contacts.push(contact)

  saveContacts(contacts)

  router.push(`/contact/${contact.id}`)
}
</script>

<template>
  <main class="form-page">

    <RouterLink to="/" class="back-button">
      ← Back to Contacts
    </RouterLink>

    <section class="form-card">

      <div class="form-header">
        <h1>Add New Contact</h1>
        <p>Enter the information below to create a new contact.</p>
      </div>

      <form @submit.prevent="addContact">

        <div class="form-grid">

          <div class="form-group">
            <label>First Name *</label>
            <input
              v-model.trim="newContact.firstName"
              type="text"
              placeholder="Enter first name"
              required
            />
          </div>

          <div class="form-group">
            <label>Last Name *</label>
            <input
              v-model.trim="newContact.lastName"
              type="text"
              placeholder="Enter last name"
              required
            />
          </div>

          <div class="form-group">
            <label>Email *</label>
            <input
              v-model.trim="newContact.email"
              type="email"
              placeholder="Enter email address"
              required
            />
          </div>

          <div class="form-group">
            <label>Phone Number</label>
            <input
              v-model.trim="newContact.phone"
              type="tel"
              placeholder="Enter phone number"
            />
          </div>

          <div class="form-group">
            <label>Company</label>
            <input
              v-model.trim="newContact.company"
              type="text"
              placeholder="Enter company"
            />
          </div>

          <div class="form-group">
            <label>Address</label>
            <input
              v-model.trim="newContact.address"
              type="text"
              placeholder="Enter address"
            />
          </div>

        </div>

        <div class="form-group">
          <label>Notes</label>
          <textarea
            v-model.trim="newContact.notes"
            placeholder="Add additional information..."
            rows="4"
          ></textarea>
        </div>

        <div class="form-actions">

          <RouterLink to="/" class="cancel-button">
            Cancel
          </RouterLink>

          <button type="submit" class="save-button">
            Save Contact
          </button>

        </div>

      </form>

    </section>

  </main>
</template>