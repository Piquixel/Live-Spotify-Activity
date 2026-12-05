import { getColorSync, type Color } from 'colorthief'

interface ColorResponse {
  hex: string;
  rgb: [number, number, number];
  text: string;
}

export function getCoverColor (img: string): Promise<ColorResponse> {
  return new Promise(resolve => {
    const colorSampler = new Image()
    colorSampler.crossOrigin = 'Anonymous'

    colorSampler.addEventListener('load', () => {
      const color: Color | null = getColorSync(colorSampler)
      if (color == null) {
        resolve({
          hex: '#000',
          rgb: [0, 0, 0],
          text: '#fff',
        })
        return
      }
      resolve({
        hex: color.hex(),
        rgb: color.array(),
        text: color.textColor,
      })
    })

    colorSampler.addEventListener('error', () => {
      resolve({
        hex: '#000',
        rgb: [0, 0, 0],
        text: '#fff',
      })
    })

    colorSampler.src = img
  })
}
