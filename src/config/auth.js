import bcrypt from 'bcryptjs'

// The password is set via environment variable
// For development, you can set it in .env file as VITE_SITE_PASSWORD
const SITE_PASSWORD = import.meta.env.VITE_SITE_PASSWORD || 'itopensattheclose'

// Pre-hash the password for comparison
// In a real production app, you'd store the hash and compare against it
// For this client-side demo, we hash on-the-fly
const SALT_ROUNDS = 10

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
  // Simple comparison for this demo site
  // In production, you'd compare hashed values
  return enteredPassword === SITE_PASSWORD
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
