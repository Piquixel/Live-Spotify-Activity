export class RealtimeService {
  private ws: WebSocket | null = null
  private userId: string
  private onMessage: (data: WS_RESPONSE) => void
  private heartbeat: number | string | NodeJS.Timeout | undefined

  constructor (url: string, userId: string, onMessage: (data: WS_RESPONSE) => void) {
    this.onMessage = onMessage
    this.userId = userId
    this.connect(url)
  }

  public connect (url: string) {
    this.ws = new WebSocket(url)

    this.ws.onopen = () => {
      console.log('Websocket connected - sending initialize')

      this.ws!.send(
        JSON.stringify({
          op: 2,
          d: {
            subscribe_to_id: this.userId,
            // subscribe_to_all: true,
          },
        })
      )

      if (!this.heartbeat) {
        this.heartbeat = setInterval(() => {
          this.ws!.send(
            JSON.stringify({
              op: 3,
            })
          )
        }, 30000)
      }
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
      clearInterval(this.heartbeat)
    }
  }

  public send (data: unknown) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    } else {
      console.warn('WebSocket not open - message dropped')
    }
  }

  public disconnect () {
    this.ws?.close()
  }
}
