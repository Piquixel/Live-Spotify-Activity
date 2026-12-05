import { loadKawarp, unloadKawarp } from './canva'
import { getCoverColor } from './colorthief'
import { formatArtists } from './utils'

// UI Elements Cache
const UI = {
  root: document.querySelector<HTMLElement>(':root'),
  status: document.getElementById('activity-status'),
  trackTitle: document.querySelector<HTMLHeadingElement>('.track__title'),
  trackArtist: document.querySelector('.track__artist'),
  userButton: document.getElementById('set-listener-id-btn') as HTMLButtonElement,
  cover: document.querySelector<HTMLImageElement>('.track__cover'),
  canvas: document.querySelector<HTMLCanvasElement>('canvas'),
}

let currentTrack: string = ''

export async function updateUI (spotifyData: Lanyard.SpotifyData) {
  if (currentTrack === spotifyData.track_id) return
  currentTrack = spotifyData.track_id

  document.body.style.color = (await getCoverColor(spotifyData.album_art_url)).text

  if (UI.trackTitle) UI.trackTitle.textContent = spotifyData.song
  if (UI.trackArtist) UI.trackArtist.textContent = formatArtists(spotifyData.artist)

  document.title = `${process.env.PAGE_TITLE || ''} - ${spotifyData.song}`.trim()

  if (UI.cover) UI.cover.src = spotifyData.album_art_url

  UI.root?.style.setProperty(
    '--dominant-color',
    (await getCoverColor(spotifyData.album_art_url)).hex
  )

  loadKawarp(spotifyData.album_art_url)
}

export function clearUI () {
  currentTrack = ''

  document.body.removeAttribute('style')

  if (UI.trackTitle) UI.trackTitle.textContent = ''
  if (UI.trackArtist) UI.trackArtist.textContent = ''

  document.title = process.env.PAGE_TITLE || ''

  if (UI.cover) UI.cover.src = ''

  UI.root?.style.removeProperty('--dominant-color')

  unloadKawarp()
}

export function updateUserStat (name: string, listening: boolean) {
  if (UI.status) {
    UI.status.textContent = listening ? '• Listening to Spotify' : '• Offline/Not Listening'
  }
  if (UI.userButton && UI.userButton.textContent !== name) UI.userButton.textContent = name
}

export function setTrack (trackId: string) {
  currentTrack = trackId
}
