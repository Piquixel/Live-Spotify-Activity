const formatCache = new Map<string, string>()
const MAX_FORMAT_CACHE = 64

function setCachedFormat (key: string, value: string): void {
  if (formatCache.has(key)) {
    formatCache.set(key, value)
    return
  }

  if (formatCache.size >= MAX_FORMAT_CACHE) {
    const oldestKey = formatCache.keys().next().value!
    formatCache.delete(oldestKey)
  }

  formatCache.set(key, value)
}

/**
 * Formats a semicolon separated string of artists into a comma separated string with an ampersand at the end
 */
export function formatArtists (artistString: string): string {
  const cached = formatCache.get(artistString)
  if (cached != null) return cached

  const parts = artistString.split('; ')
  const artists: string[] = []

  parts.forEach(part => {
    if (part) artists.push(part)
  })

  if (artists.length === 0) return ''
  if (artists.length === 1) return artists[0]

  let result = artists[0]
  const last = artists.length - 1

  artists.forEach((artist, index) => {
    if (index === last) result += ' & ' + artist
    else result += ', ' + artist
  })

  setCachedFormat(artistString, result)
  return result
}

/**
 * Validates if a string is a valid Discord ID Snowflake (17-19 digits)
 */
export function isValid (id: string): boolean {
  const len = id.length
  if (len < 17 || len > 19) return false
  return /^\d+$/.test(id)
}

export function getDuration (difference: number): string {
  const dMin = Math.floor(difference / 60)
  const dSec = Math.floor(difference % 60)

  return `${dMin}:${dSec.toString().padStart(2, '0')}`
}

export function deobfuscateUrl (url: string): string {
  return url.replace(/mp:external\/.*http(s)?\//, 'https://')
}
