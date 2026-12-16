import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const firebaseKeyNames = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
]

const missingFirebaseKeys = firebaseKeyNames.filter(
  (key) => !import.meta.env[key]?.trim(),
)

const rootElement = document.getElementById('root')

if (missingFirebaseKeys.length > 0) {
  rootElement.innerHTML = `
    <main class="setup-error">
      <h1>CampusEats could not start</h1>
      <p>Firebase configuration is missing. Copy <code>.env.example</code> to <code>.env.local</code>, add the six values from your Firebase project settings, and restart the dev server.</p>
      <p class="muted">Missing: ${missingFirebaseKeys.join(', ')}</p>
    </main>
  `
} else {
  import('./App.jsx').then(({ default: App }) => {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
}
