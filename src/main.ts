import { clearUI, setTrack, updateUI, updateUserStat, updateYtUI } from './modules/ui'
import { isValid } from './modules/utils'
import { RealtimeService } from './services/websocket'

// -- Cached DOM References (avoids repeated lookups) --
const userButton = document.querySelector<HTMLButtonElement>('#change-user-btn')
let currentUser = process.env.DEFAULT_ID!
let ws: RealtimeService | null = null

// -- Memoized message handler (allocated once, reused across reconnects) --
const handleMessage = (e: WS_RESPONSE) => {
  const ytActivity = Array.isArray(e.d.activities)
    ? e.d.activities.find(a => a.name === 'YouTube Music')
    : undefined

  if (e.d.spotify != null) updateUI(e.d.spotify)
  else if (ytActivity) updateYtUI(ytActivity)
  else clearUI()

  if (e.d.discord_user != null) {
    updateUserStat(
      e.d.discord_user.display_name ?? e.d.discord_user.username,
      e.d.listening_to_spotify
        ? 'spotify'
        : ytActivity
          ? 'ytMusic'
          : null
    )
  }
}

// -- Initialize --
function openWebsocket (userId: string) {
  ws = new RealtimeService(process.env.API_URL!, userId, handleMessage)
}

// -- Click handler: defer disconnect until we know the ID actually changed --

userButton?.addEventListener('click', () => {
  const newId = prompt('Enter a Discord User ID', currentUser) || process.env.DEFAULT_ID!

  if (!newId) return
  const trimmed = newId.trim()

  if (trimmed === currentUser) return

  if (isValid(trimmed)) {
    currentUser = trimmed
    setTrack('')
  }

  // Disconnect old connection, then establish new one
  ws?.disconnect()
  openWebsocket(currentUser)
})

openWebsocket(currentUser)
