import { loadKawarp, unloadKawarp } from './canvas'
import { getCoverColor } from './colorthief'
import { deobfuscateUrl, formatArtists, getDuration } from './utils'

// UI Elements Cache
const UI = {
  root: document.querySelector<HTMLElement>(':root'),
  status: document.querySelector<HTMLHeadingElement>('#activity-status'),
  trackTitle: document.querySelector<HTMLHeadingElement>('.track__title'),
  trackArtist: document.querySelector<HTMLParagraphElement>('.track__artist'),
  userButton: document.querySelector<HTMLButtonElement>('#change-user-btn'),
  cover: document.querySelector<HTMLImageElement>('.track__cover'),
  canvas: document.querySelector<HTMLCanvasElement>('canvas'),
  toastContainer: document.querySelector<HTMLDivElement>('#toasts-container'),
  progressContainer: document.querySelector<HTMLDivElement>('.track__progress'),
  totalDuration: document.getElementById('total-duration'),
  currentProgress: document.getElementById('current-progress'),
  songProgress: document.querySelector<HTMLProgressElement>('progress'),
}

let currentTrack: string = ''
let currentDuration: string = ''
let currentTitle: string = ''
let currentCoverSrc: string = ''
let currentBodyColor: string = ''
let currentDominantColor: string = ''

const thumbnailCache = new Map<string, string>()
const MAX_THUMBNAIL_CACHE = 32

function cacheThumbnail (url: string, status: string): void {
  if (thumbnailCache.has(url)) {
    thumbnailCache.set(url, status)
    return
  }

  if (thumbnailCache.size >= MAX_THUMBNAIL_CACHE) {
    const oldestKey = thumbnailCache.keys().next().value!
    thumbnailCache.delete(oldestKey)
  }

  thumbnailCache.set(url, status)
}

function getYoutubeId (url: string): string | null {
  const match = url.match(/watch\?v=([A-Za-z0-9_-]+)&?/)
  return match?.[1] ?? null
}

let progressInterval: number | string | NodeJS.Timeout | undefined

export async function updateUI (spotifyData: Lanyard.SpotifyData): Promise<void> {
  if (currentTrack === spotifyData.track_id) return
  currentTrack = spotifyData.track_id

  clearInterval(progressInterval)
  progressInterval = undefined

  const color = await getCoverColor(spotifyData.album_art_url)

  const newBodyColor = color.text
  const newDominantColor = color.hex

  const timestampsDiff = (spotifyData.timestamps.end - spotifyData.timestamps.start) / 1000
  const newDuration = getDuration(timestampsDiff)

  if (UI.totalDuration && newDuration !== currentDuration) {
    currentDuration = newDuration
    UI.totalDuration.textContent = currentDuration
  }

  if (UI.progressContainer && UI.progressContainer.hasAttribute('data-hidden')) {
    UI.progressContainer.removeAttribute('data-hidden')
  }

  let progressDiff = (Date.now() - spotifyData.timestamps.start) / 1000
  if (UI.currentProgress) UI.currentProgress.textContent = getDuration(progressDiff)
  if (UI.songProgress) UI.songProgress.value = Math.ceil((progressDiff / timestampsDiff) * 100)

  if (UI.currentProgress && UI.songProgress && !progressInterval) {
    const timer = UI.currentProgress
    const progress = UI.songProgress
    progressInterval = setInterval(() => {
      progressDiff++
      timer.textContent = getDuration(progressDiff)

      const progressPercent = Math.ceil((progressDiff / timestampsDiff) * 100)
      progress.value = progressPercent

      if (progressDiff >= timestampsDiff) {
        clearInterval(progressInterval)
        progressInterval = undefined
      }
    }, 1000)
  }

  if (newBodyColor !== currentBodyColor) {
    currentBodyColor = newBodyColor
    UI.root?.style.setProperty('--contrast-hsl', newBodyColor === '#ffffff' ? '0 0 100' : '0 0 0')
  }

  if (newDominantColor !== currentDominantColor) {
    currentDominantColor = newDominantColor
    UI.root?.style.setProperty('--dominant-color', newDominantColor)
  }

  if (UI.trackTitle && spotifyData.song) UI.trackTitle.textContent = spotifyData.song
  if (UI.trackArtist && spotifyData.artist) {
    const formated = formatArtists(spotifyData.artist)
    UI.trackArtist.textContent = formated
  }

  const newTitle = `${process.env.PAGE_TITLE} - ${spotifyData.song}`.trim()
  if (newTitle !== currentTitle) {
    currentTitle = newTitle
    document.title = newTitle
  }

  if (UI.cover && spotifyData.album_art_url !== currentCoverSrc) {
    if (UI.cover.hasAttribute('data-hidden')) {
      const cover = UI.cover
      const onLoad = () => {
        cover.removeEventListener('load', onLoad)
        currentCoverSrc = cover.src
        cover.removeAttribute('data-hidden')
        loadKawarp(currentCoverSrc)
      }

      cover.addEventListener('load', onLoad, { once: true })

      cover.src = spotifyData.album_art_url
      return
    }

    const newCover = document.createElement('img')
    const cover = UI.cover

    newCover.classList.add('track__cover', 'track__cover--transition')

    const onLoad = () => {
      newCover.removeEventListener('load', onLoad)

      cover.insertAdjacentElement('afterend', newCover)

      newCover.getBoundingClientRect()

      const duration = 400
      const oldCover = cover

      newCover.animate(
        [
          { opacity: '0', transform: 'scale(1.05)' },
          { opacity: '1', transform: 'scale(1)' },
        ],
        { duration, easing: 'ease-out' }
      )

      oldCover.animate(
        [
          { opacity: '1', transform: 'scale(1)' },
          { opacity: '0', transform: 'scale(1.03)' },
        ],
        { duration, easing: 'ease-in' }
      )

      setTimeout(() => {
        currentCoverSrc = newCover.src
        oldCover.src = currentCoverSrc
        oldCover.style.opacity = '1'
        oldCover.style.transform = 'scale(1)'
        newCover.remove()
      }, duration)

      loadKawarp(newCover.src)
    }

    newCover.addEventListener('load', onLoad, { once: true })

    newCover.src = spotifyData.album_art_url
  }
}

export async function updateYtUI (ytData?: Lanyard.DiscordActivity): Promise<void> {
  if (!ytData || currentTrack === ytData.details!) return
  currentTrack = ytData.details!

  clearInterval(progressInterval)
  progressInterval = undefined

  const color = await getCoverColor(
    `https://i.ytimg.com/vi/${getYoutubeId(ytData.details_url!)}/maxresdefault.jpg`
  )

  const newBodyColor = color.text
  const newDominantColor = color.hex

  if (ytData.timestamps) {
    const timestampsDiff = (ytData.timestamps.end! - ytData.timestamps.start) / 1000
    const newDuration = getDuration(timestampsDiff)

    if (UI.totalDuration && newDuration !== currentDuration) {
      currentDuration = newDuration
      UI.totalDuration.textContent = currentDuration
    }

    if (UI.progressContainer && UI.progressContainer.hasAttribute('data-hidden')) {
      UI.progressContainer.removeAttribute('data-hidden')
    }

    let progressDiff = (Date.now() - ytData.timestamps.start) / 1000
    if (UI.currentProgress) UI.currentProgress.textContent = getDuration(progressDiff)
    if (UI.songProgress) UI.songProgress.value = Math.ceil((progressDiff / timestampsDiff) * 100)

    if (UI.currentProgress && UI.songProgress && !progressInterval) {
      const timer = UI.currentProgress
      const progress = UI.songProgress
      progressInterval = setInterval(() => {
        progressDiff++
        timer.textContent = getDuration(progressDiff)

        const progressPercent = Math.ceil((progressDiff / timestampsDiff) * 100)
        progress.value = progressPercent

        if (progressDiff >= timestampsDiff) {
          clearInterval(progressInterval)
          progressInterval = undefined
        }
      }, 1000)
    }
  }

  if (newBodyColor !== currentBodyColor) {
    currentBodyColor = newBodyColor
    UI.root?.style.setProperty('--contrast-hsl', newBodyColor === '#ffffff' ? '0 0 100' : '0 0 0')
  }

  if (newDominantColor !== currentDominantColor) {
    currentDominantColor = newDominantColor
    UI.root?.style.setProperty('--dominant-color', newDominantColor)
  }

  if (UI.trackTitle && ytData.details) UI.trackTitle.textContent = ytData.details
  if (UI.trackArtist && ytData.state) {
    const formated = formatArtists(ytData.state)
    UI.trackArtist.textContent = formated
  }

  const newTitle = `${process.env.PAGE_TITLE} - ${ytData.details}`.trim()
  if (newTitle !== currentTitle) {
    currentTitle = newTitle
    document.title = newTitle
  }

  const primaryUrl =
    `https://i.ytimg.com/vi/${getYoutubeId(ytData.details_url!)}/maxresdefault.jpg` ||
    deobfuscateUrl(ytData.assets?.large_image!)
  // const cachedSrc = thumbnailCache.get(primaryUrl) === 'success' ? primaryUrl : null

  if (UI.cover && primaryUrl !== currentCoverSrc) {
    if (UI.cover.hasAttribute('data-hidden')) {
      const cover = UI.cover
      const onLoad = () => {
        cover.removeEventListener('load', onLoad)
        cover.removeEventListener('error', onError)
        currentCoverSrc = cover.src
        cover.removeAttribute('data-hidden')
        cacheThumbnail(cover.src, 'success')
        loadKawarp(currentCoverSrc)
      }

      const onError = () => {
        cover.removeEventListener('load', onLoad)
        cover.removeEventListener('error', onError)
        cacheThumbnail(cover.src, 'failed')
      }

      cover.addEventListener('load', onLoad, { once: true })
      cover.addEventListener('error', onError, { once: true })

      cover.src = primaryUrl
      return
    }

    const newCover = document.createElement('img')
    const cover = UI.cover

    newCover.classList.add('track__cover', 'track__cover--transition')

    const onLoad = () => {
      newCover.removeEventListener('load', onLoad)
      newCover.removeEventListener('error', onError)
      cacheThumbnail(newCover.src, 'success')

      cover.insertAdjacentElement('afterend', newCover)

      newCover.getBoundingClientRect()

      const duration = 400
      const oldCover = cover

      newCover.animate(
        [
          { opacity: '0', transform: 'scale(1.05)' },
          { opacity: '1', transform: 'scale(1)' },
        ],
        { duration, easing: 'ease-out' }
      )

      oldCover.animate(
        [
          { opacity: '1', transform: 'scale(1)' },
          { opacity: '0', transform: 'scale(1.03)' },
        ],
        { duration, easing: 'ease-in' }
      )

      setTimeout(() => {
        currentCoverSrc = newCover.src
        oldCover.src = currentCoverSrc
        oldCover.style.opacity = '1'
        oldCover.style.transform = 'scale(1)'
        newCover.remove()
      }, duration)

      loadKawarp(newCover.src)
    }

    const onError = () => {
      newCover.removeEventListener('load', onLoad)
      newCover.removeEventListener('error', onError)
      cacheThumbnail(newCover.src, 'failed')
    }

    newCover.addEventListener('load', onLoad, { once: true })
    newCover.addEventListener('error', onError, { once: true })

    newCover.src = primaryUrl
  }
}

export function clearUI () {
  currentTrack = ''
  currentCoverSrc = ''
  currentTitle = ''

  currentBodyColor = ''
  UI.root?.style.removeProperty('--contrast-hsl')

  currentDominantColor = ''
  UI.root?.style.removeProperty('--dominant-color')

  clearInterval(progressInterval)
  progressInterval = undefined

  if (UI.currentProgress) UI.currentProgress.textContent = '0:00'
  if (UI.songProgress) UI.songProgress.value = 0
  if (UI.totalDuration) UI.totalDuration.textContent = '0:00'

  if (UI.progressContainer) UI.progressContainer.dataset.hidden = ''

  if (UI.trackTitle && UI.trackTitle.textContent) UI.trackTitle.textContent = ''
  if (UI.trackArtist && UI.trackArtist.textContent) UI.trackArtist.textContent = ''

  if (currentTitle !== (process.env.PAGE_TITLE || '')) {
    currentTitle = process.env.PAGE_TITLE || ''
    document.title = currentTitle
  }

  if (UI.cover && UI.cover.src) {
    UI.cover.removeAttribute('src')
    UI.cover.removeAttribute('style')
    UI.cover.dataset.hidden = 'true'
  }

  unloadKawarp()
}

export function updateUserStat (name: string, listening: 'spotify' | 'ytMusic' | null): void {
  if (UI.status) {
    const newText =
      listening == null
        ? '• Offline/Not Listening'
        : listening === 'spotify'
          ? '• Listening to Spotify'
          : '• Listening to YouTube Music'
    if (UI.status.textContent !== newText) UI.status.textContent = newText
  }

  if (UI.userButton && UI.userButton.textContent !== name) UI.userButton.textContent = name
}

export function setTrack (trackId: string): void {
  currentTrack = trackId
}

const TOAST_TYPES: Record<string, { bg: string; border: string }> = {
  info: { bg: 'rgba(30, 30, 30, 0.95)', border: '#555' },
  success: { bg: 'rgba(22, 101, 54, 0.95)', border: '#22c55e' },
  warning: { bg: 'rgba(120, 84, 0, 0.95)', border: '#f59e0b' },
  error: { bg: 'rgba(127, 29, 29, 0.95)', border: '#ef4444' },
}

export function showToast (
  message: string,
  options?: { type?: 'info' | 'error' | 'warning' | 'success'; delay?: number }
) {
  const container = document.getElementById('toasts-container')
  if (!container) return

  const type = options?.type ?? 'info'
  const styles = TOAST_TYPES[type]

  const toast = document.createElement('div')
  toast.classList.add('toast')
  toast.dataset.type = type
  toast.style.backgroundColor = styles.bg
  toast.style.borderLeft = `4px solid ${styles.border}`
  toast.textContent = message

  toast.style.marginBottom = '-250px'
  toast.style.opacity = '0'
  toast.style.transition = 'none'

  container.append(toast)

  requestAnimationFrame(() => {
    toast.style.transition = 'margin-bottom 250ms ease-in-out, opacity 250ms ease-in-out'
    toast.style.marginBottom = '0px'
    toast.style.opacity = '1'
  })

  let dismissed = false

  const dismiss = () => {
    if (dismissed) return
    dismissed = true

    toast.style.transition = 'margin-bottom 250ms ease-in-out, opacity 250ms ease-in-out'
    toast.style.marginBottom = '-250px'
    toast.style.opacity = '0'

    setTimeout(() => toast.remove(), 250)
  }

  toast.addEventListener('click', dismiss)

  const autoDismiss = () => {
    setTimeout(dismiss, options?.delay ?? 3000)
  }

  if (document.hasFocus()) autoDismiss()
  else {
    const onFocus = () => {
      window.removeEventListener('focus', onFocus)
      autoDismiss()
    }
    window.addEventListener('focus', onFocus, { once: true })
  }
}
