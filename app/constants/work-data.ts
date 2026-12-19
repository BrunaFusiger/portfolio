export type WorkCardMedia =
  | {
      kind: 'photo'
      src: string
      alt: string
      video?: string
    }
  | { kind: 'animation'; src: string }

export type WorkCard = {
  to: string
  project: string
  summary: string
  media: WorkCardMedia
}

export const WORK_CARDS: WorkCard[] = [
  {
    to: '/work/euvetia-platform',
    project: 'Euvetia',
    summary: 'One place that explains Switzerland to expats. It didn’t exist, so I cofounded it.',
    media: {
      kind: 'photo',
      src: '/media/work/euvetia-cover.webp',
      alt: 'The Euvetia platform on a laptop, on a stone table next to a small Swiss flag',
    },
  },
  {
    to: '/work/euvetia-permit-checker',
    project: 'Permit checker',
    summary: 'It turns dense Swiss immigration rules into a short, personalized result.',
    media: { kind: 'animation', src: '/animations/euvetia-bento.json' },
  },
  {
    to: '/work/apartment-hunt',
    project: 'Apartment hunt',
    summary: 'It keeps a whole apartment search in one place, from the map to the viewing.',
    media: {
      kind: 'photo',
      src: '/media/cases/apartment-hunt/launch-poster.jpg',
      alt: 'Apartment hunt in Euvetia, with saved search areas and a board that tracks each apartment',
      video: '/media/work/apartment-hunt-launch.mp4',
    },
  },
  {
    to: '/garden/pintell',
    project: 'Pintell',
    summary: 'Figma-style comments for localhost. You pin a note and Claude changes the code.',
    media: {
      kind: 'photo',
      src: '/media/garden/pintell/cover.png',
      alt: 'Pintell panel with three comments ready to send to Claude',
    },
  },
]
