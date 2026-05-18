const path = require('path')

function getEnvPath() {
  const argv = process.argv

  const eqArg = argv.find((item) => item.startsWith('--env='))
  if (eqArg) {
    const value = eqArg.split('=').slice(1).join('=').trim()
    if (value) return value
  }

  const idx = argv.findIndex((item) => item === '--env')
  if (idx !== -1) {
    const value = argv[idx + 1]
    if (value && !value.startsWith('--')) return value
  }

  return '.env.local'
}

const envPath = getEnvPath()

require('dotenv').config({ path: path.resolve(process.cwd(), envPath) })

module.exports = {
  envPath,
}
