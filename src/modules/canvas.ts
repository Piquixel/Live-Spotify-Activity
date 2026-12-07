import { Kawarp } from '@kawarp/core'
import { getCoverColor } from './colorthief'

const aside = document.querySelector('aside')
let cachedCanvas: HTMLCanvasElement | null = null

const coverColorCache = new Map<string, [number, number, number]>()

let kawarp: Kawarp | null = null

let pendingTransitonId = 0

export async function loadKawarp (src: string): Promise<void> {
  if (aside == null) return

  const currentId = ++pendingTransitonId

  if (cachedCanvas == null && kawarp == null) {
    const canvas = document.createElement('canvas')
    canvas.classList.add('track__background')
    cachedCanvas = canvas

    let colorEntry = coverColorCache.get(src)
    if (colorEntry == null) {
      const raw = await getCoverColor(src)
      colorEntry = raw.rgb.map(x => (x /= 255)) as [number, number, number]
      coverColorCache.set(src, colorEntry)
    }

    kawarp = new Kawarp(canvas, {
      saturation: 1.8,
      tintColor: colorEntry,
      transitionDuration: 350,
      animationSpeed: 1.5,
    })

    aside.prepend(canvas)

    canvas.animate([{ opacity: '0' }, { opacity: '1' }], {
      duration: 350,
      easing: 'ease',
    })
  }

  if (kawarp == null) return

  if (pendingTransitonId !== currentId) return

  await kawarp.loadImage(src)

  if (pendingTransitonId !== currentId) return

  kawarp.start()
}

export function unloadKawarp (): void {
  if (kawarp == null || cachedCanvas == null) return

  cachedCanvas.animate([{ opacity: '1' }, { opacity: '0' }], {
    duration: 350,
    easing: 'ease',
  })

  setTimeout(() => {
    kawarp?.stop()
    kawarp?.dispose()
    kawarp = null
    cachedCanvas?.remove()
    cachedCanvas = null
  }, 350)
}
