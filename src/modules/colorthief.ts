interface ColorResponse {
  hex: string;
  rgb: [number, number, number];
  text: string;
}

const { getColorSync } = ColorThief

const FALLBACK_COLOR: ColorResponse = {
  hex: '#000',
  rgb: [0, 0, 0],
  text: '#fff',
}

const colorCache = new Map<string, ColorResponse>()
const MAX_CACHE_SIZE = 64

function setCachedColor (url: string, color: ColorResponse): void {
  if (colorCache.has(url)) {
    colorCache.set(url, color)
    return
  }

  if (colorCache.size >= MAX_CACHE_SIZE) {
    const firstKey = colorCache.keys().next().value!
    colorCache.delete(firstKey)
  }

  colorCache.set(url, color)
}

export function getCoverColor (img: string): Promise<ColorResponse> {
  const cached = colorCache.get(img)
  if (cached != null) return Promise.resolve(cached)

  return new Promise(resolve => {
    const colorSampler = new Image()
    colorSampler.crossOrigin = 'Anonymous'

    colorSampler.addEventListener('load', () => {
      const color = getColorSync(colorSampler)

      const result: ColorResponse =
        color == null
          ? FALLBACK_COLOR
          : {
              hex: color.hex(),
              rgb: color.array() as [number, number, number],
              text: color.textColor,
            }

      setCachedColor(img, result)
      resolve(result)
    })

    colorSampler.addEventListener('error', () => {
      setCachedColor(img, FALLBACK_COLOR)
      resolve(FALLBACK_COLOR)
    })

    colorSampler.src = img
  })
}
