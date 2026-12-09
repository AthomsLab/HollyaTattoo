export type HeroMosaicImage = {
  src: string
  alt: string
  width: number
  height: number
  priority: boolean
  zoomScale?: number
}

export type HeroExtendedImage = {
  src: string
  alt: string
  width: number
  height: number
  zoomScale?: number
}

export const heroExtendedImages: HeroExtendedImage[] = [
  {
    src: "/images/gallery/trait_epaule_cou.webp",
    alt: "Tatouage trait abstrait blackwork du bras à l'épaule jusqu'au cou",
    width: 768,
    height: 1024,
  },
  {
    src: "/images/gallery/astro_boy.webp",
    alt: "Tatouage Astro Boy fine line sur le bras",
    width: 768,
    height: 1024,
  },
]

export const heroMosaicLeftColumn: HeroMosaicImage[] = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Holly-dvJwmXk5yN8bl9vKtETtBx71xaTz5r.jpg",
    alt: "Holly concentrée sur un tatouage avec headlamp",
    width: 480,
    height: 640,
    priority: true,
  },
  {
    src: "/images/gallery/witcher_epee.webp",
    alt: "Tatouage épée blackwork sur la jambe",
    width: 731,
    height: 1024,
    priority: false,
  },
  {
    src: "/images/gallery/meduse_cote.webp",
    alt: "Tatouage méduse, lune, planètes et trèfles fine line sur les côtes",
    width: 768,
    height: 1024,
    priority: false,
  },
  {
    src: "/images/gallery/fleurs_jambe.webp",
    alt: "Tatouage composition florale sur toute la jambe - rose, hibiscus, pivoine, lys et tulipe",
    width: 768,
    height: 1024,
    priority: false,
  },
]

export const heroMosaicRightColumn: HeroMosaicImage[] = [
  {
    src: "/images/gallery/tiger_arm.webp",
    alt: "Tatouage tigre blackwork sur l'avant-bras",
    width: 576,
    height: 1024,
    priority: false,
  },
  {
    src: "/images/gallery/papillons.webp",
    alt: "Tatouage deux papillons fine line sur le bras",
    width: 768,
    height: 1024,
    priority: false,
  },
  {
    src: "/images/back_flower.webp",
    alt: "Tatouage floral fine line dans le dos - fleur en traits délicats",
    width: 480,
    height: 640,
    priority: false,
  },
]
