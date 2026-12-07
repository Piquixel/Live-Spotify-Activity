import { showToast } from '../modules/ui'

export class RealtimeService {
  private ws: WebSocket | null = null
  private userId: string
  private onMessage: (data: WS_RESPONSE) => void
  private heartbeat?: number | string | NodeJS.Timeout
  private reconnectTimer?: number | string | NodeJS.Timeout
  private reconnectAttempts: number = 0
  private isManuallyDisconnected: boolean = false
  private url: string

  constructor (url: string, userId: string, onMessage: (data: WS_RESPONSE) => void) {
    this.url = url
    this.onMessage = onMessage
    this.userId = userId
    this.setupVisibilityListener()
    this.connect(url)
  }

  public connect (url: string): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) return

    this.ws = new WebSocket(url)

    this.ws.onopen = () => {
      console.log('Websocket connected - sending initialize')
      if (this.reconnectAttempts > 0) showToast('Reconnected', { type: 'success', delay: 1500 })
      this.reconnectAttempts = 0

      this.ws!.send(
        JSON.stringify({
          op: 2,
          d: {
            subscribe_to_id: this.userId,
          },
        })
      )

      this.startHeartbeat()
    }

    this.ws.onmessage = event => {
      const data = JSON.parse(event.data)
      this.onMessage(data)
    }

    this.ws.onerror = error => {
      console.error('WebSocket error:', error)
    }

    this.ws.onclose = event => {
      console.log(`WebSocket closed: code=${event.code}, reason=${event.reason}`)
      this.stopHeartbeat()

      if (this.isManuallyDisconnected) return

      if (event.code === 1002 || event.code === 1006 || event.code === 1000) {
        showToast('Connection lost - reconnecting...', { type: 'warning', delay: 2000 })
        this.scheduleReconnect()
      }
    }
  }

  private scheduleReconnect () {
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000)
    this.reconnectAttempts++

    console.log(`Scheduling WebSocket reconnect in ${delay}ms (attempt ${this.reconnectAttempts})`)

    if (this.reconnectTimer) clearTimeout(this.reconnectTimer)

    this.reconnectTimer = setTimeout(() => this.connect(this.url), delay)
  }

  private startHeartbeat () {
    this.stopHeartbeat()

    if (!this.heartbeat) {
      this.heartbeat = setInterval(() => {
        if (this.ws?.readyState === WebSocket.OPEN) {
          this.ws.send(JSON.stringify({
            op: 3
          }))
        }
      }, 30000)
    }
  }

  private stopHeartbeat () {
    if (this.heartbeat) {
      clearInterval(this.heartbeat)
      this.heartbeat = undefined
    }
  }

  private setupVisibilityListener () {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        if (!this.ws || this.ws.readyState === WebSocket.CLOSED) {
          console.log('Back to focus - reconnecting WebSocket')
          showToast('reconnecting to WebSocket', { type: 'info' })

          this.reconnectAttempts = 0
          this.connect(this.url)
        }
      }
    })
  }

  public send (data: unknown) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    } else {
      console.warn('WebSocket not open - message dropped')
    }
  }

  public disconnect () {
    this.isManuallyDisconnected = true
    this.stopHeartbeat()
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = undefined
    }
    this.ws?.close()
  }
}
