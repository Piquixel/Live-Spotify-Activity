import { clearUI, setTrack, updateUI, updateUserStat } from './modules/ui'
import { isValid } from './modules/utils'
import { RealtimeService } from './services/websocket'

const userButton = document.getElementById('set-listener-id-btn')
let currentUser = process.env.DEFAULT_ID!
let ws: RealtimeService | null = null

// Initialize
function openWebsocket (userId: string) {
  ws = new RealtimeService(process.env.API_URL!, userId, e => {
    if (e.d.spotify != null) updateUI(e.d.spotify)
    else clearUI()

    if (e.d.discord_user != null) {
      updateUserStat(
        e.d.discord_user.display_name ?? e.d.discord_user.username,
        e.d.listening_to_spotify
      )
    }
  })
}

userButton?.addEventListener('click', () => {
  const newId = prompt('Enter a Discord User ID', currentUser) || process.env.DEFAULT_ID!

  if (newId === currentUser) return

  if (newId && isValid(newId)) {
    currentUser = newId.trim()
    setTrack('')
  }
  ws?.disconnect()
  openWebsocket(currentUser)
})

openWebsocket(currentUser)
