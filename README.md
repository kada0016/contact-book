# Contact Book

A simple and modern Contact Book web application built using Vue 3, Vite, Vue Router 4, and Local Storage.

The application allows users to manage their personal contacts by adding, viewing, searching, editing, and deleting contact information.

## Features

- **View Contacts:** Display all saved contacts in an organized list.
- **Alphabetical Sorting:** Automatically sort contacts by last name.
- **Search Contacts:** Search contacts using their first or last name.
- **Contact Details:** View complete contact information, including email, phone number, company, address, and notes.
- **Add Contacts:** Create new contacts using a simple form.
- **Edit Contacts:** Update existing contact information.
- **Delete Contacts:** Remove contacts from the application.
- **Local Storage:** Save contact information in the browser so it remains available after refreshing the page.
- **Responsive Design:** Clean and user-friendly interface for different screen sizes.

## Technologies Used

- Vue 3
- Vite
- Vue Router 4
- JavaScript
- HTML5
- CSS3
- Browser Local Storage

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/kada0016/contact-book.git
   ```

2. Navigate to the project directory:

   ```bash
   cd contact-book
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173/
   ```

## Application Routes

| Route | Description |
|---|---|
| `/` | Displays all contacts |
| `/contact/:id` | Displays individual contact details |
| `/add` | Opens the add contact form |
| `/edit/:id` | Opens the edit contact form |

## Data Storage

The application uses the browser's Local Storage to save contact information.

Contact data is stored in JSON format under the `contacts` key. This allows contact information to remain saved when the browser is refreshed or reopened.

## Project Structure

```text
contact-book/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │
│   ├── router/
│   │   └── index.js
│   │
│   ├── utils/
│   │   └── contacts.js
│   │
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── ContactDetails.vue
│   │   ├── AddContact.vue
│   │   └── EditContact.vue
│   │
│   ├── App.vue
│   ├── main.js
│   └── style.css
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Author

**Jishnuprasad Kadavil Shaju**

Interactive Media Design  
Algonquin College

## GitHub Repository

https://github.com/kada0016/contact-book