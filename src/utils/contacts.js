const STORAGE_KEY = 'contacts'

// Sample contacts
const sampleContacts = [
  {
    id: '1',
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex@example.com',
    phone: '613-555-0123',
    company: 'Creative Studio',
    address: 'Ottawa, Ontario',
    notes: 'Graphic designer'
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Brown',
    email: 'sarah@example.com',
    phone: '613-555-0456',
    company: 'Tech Solutions',
    address: 'Toronto, Ontario',
    notes: 'Web developer'
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Wilson',
    email: 'michael@example.com',
    phone: '613-555-0789',
    company: 'Digital Media',
    address: 'Ottawa, Ontario',
    notes: 'Photographer'
  }
]

// Get contacts from Local Storage
export function getContacts() {
  const savedContacts = localStorage.getItem(STORAGE_KEY)

  if (savedContacts) {
    return JSON.parse(savedContacts)
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(sampleContacts)
  )

  return sampleContacts
}

// Save contacts to Local Storage
export function saveContacts(contacts) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(contacts)
  )
}

// Get one contact by ID
export function getContactById(id) {
  const contacts = getContacts()

  return contacts.find(contact => contact.id === id)
}