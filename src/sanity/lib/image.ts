import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

type Size = { width: number; height: number }
type Crop = { top?: number; bottom?: number; left?: number; right?: number }

// The size of an image after its Studio crop, so the page reserves the right space for it
export const croppedSize = ({ width, height }: Size, crop?: Crop | null): Size => ({
  width: Math.round(width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))),
  height: Math.round(height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))),
})
