import bcrypt from 'bcryptjs'

const password = process.argv[2]

if (!password) {
  console.error('Usage: node scripts/hash-password.js <password>')
  process.exit(1)
}

const hash = bcrypt.hashSync(password, 10)
const encoded = Buffer.from(hash).toString('base64')
console.log(`\nAdd this to your .env file:\nVITE_PASSWORD_HASH=${encoded}\n`)
