import bcrypt from 'bcryptjs'

// Bcrypt hash stored as base64 in .env to avoid Vite's dotenv-expand treating $ as variable refs
const PASSWORD_HASH = atob(import.meta.env.VITE_PASSWORD_HASH || '')

// Storage key for authentication state
const AUTH_STORAGE_KEY = 'tempo_auth_verified'
const AUTH_EXPIRY_KEY = 'tempo_auth_expiry'

// Session duration: 24 hours
const SESSION_DURATION = 24 * 60 * 60 * 1000

/**
 * Verify the entered password against the configured password
 * @param {string} enteredPassword - The password entered by the user
 * @returns {Promise<boolean>} - True if password matches
 */
export async function verifyPassword(enteredPassword) {
  if (!PASSWORD_HASH) return false
  return bcrypt.compare(enteredPassword, PASSWORD_HASH)
}

/**
 * Check if user is currently authenticated
 * @returns {boolean}
 */
export function isAuthenticated() {
  try {
    const verified = localStorage.getItem(AUTH_STORAGE_KEY)
    const expiry = localStorage.getItem(AUTH_EXPIRY_KEY)

    if (!verified || !expiry) {
      return false
    }

    // Check if session has expired
    if (Date.now() > parseInt(expiry, 10)) {
      clearAuthentication()
      return false
    }

    return verified === 'true'
  } catch {
    return false
  }
}

/**
 * Set authentication state after successful login
 */
export function setAuthenticated() {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, 'true')
    localStorage.setItem(AUTH_EXPIRY_KEY, String(Date.now() + SESSION_DURATION))
  } catch {
    // localStorage not available, auth will be session-only
  }
}

/**
 * Clear authentication state (logout)
 */
export function clearAuthentication() {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    localStorage.removeItem(AUTH_EXPIRY_KEY)
  } catch {
    // localStorage not available
  }
}
