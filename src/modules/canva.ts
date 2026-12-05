import { Kawarp } from '@kawarp/core'
import { getCoverColor } from './colorthief'

const aside: HTMLElement | null = document.querySelector('aside')

let kawarp: Kawarp | null = null

export async function loadKawarp (src: string): Promise<void> {
  if (aside == null) return

  if (!document.querySelector('canvas') && kawarp == null) {
    const canvas = document.createElement('canvas')
    canvas.classList.add('track__background')

    kawarp = new Kawarp(canvas, {
      saturation: 1.8,
      tintColor: (await getCoverColor(src)).rgb.map(x => x / 255) as [number, number, number],
      transitionDuration: 250,
      animationSpeed: 1.5,
    })

    aside.prepend(canvas)

    canvas.animate([{ opacity: '0' }, { opacity: '1' }], {
      duration: 250,
      direction: 'normal',
    })
  }

  if (kawarp == null) return

  await kawarp.loadImage(src)
  kawarp.start()
}

export function unloadKawarp (): void {
  const canvas = document.querySelector('canvas')
  if (kawarp == null || canvas == null) return

  canvas.animate([{ opacity: '1' }, { opacity: '0' }], {
    duration: 250,
    direction: 'normal',
  })

  setTimeout(() => {
    kawarp?.stop()

    kawarp?.dispose()

    kawarp = null
    canvas.remove()
  }, 250)
}
