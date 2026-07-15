import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { Draggable } from 'gsap/Draggable'
import { Preloader } from './components/Preloader'
import Lenis from 'lenis'

// Web Audio API Sound Synthesizer for Retro Playful Interaction
class SoundSynth {
  private static ctx: AudioContext | null = null

  private static init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  public static playBoing() {
    try {
      this.init()
      if (!this.ctx) return
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.connect(gain)
      gain.connect(this.ctx.destination)

      const now = this.ctx.currentTime
      osc.type = 'sine'
      osc.frequency.setValueAtTime(150, now)
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.12)
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.28)

      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)

      osc.start(now)
      osc.stop(now + 0.3)
    } catch (e) {
      console.warn('AudioContext not allowed or not supported yet', e)
    }
  }

  public static playPlop() {
    try {
      this.init()
      if (!this.ctx) return
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.connect(gain)
      gain.connect(this.ctx.destination)

      const now = this.ctx.currentTime
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.1)

      gain.gain.setValueAtTime(0.18, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12)

      osc.start(now)
      osc.stop(now + 0.12)
    } catch (e) {
      console.warn('AudioContext not allowed or not supported yet', e)
    }
  }

  public static playClick() {
    try {
      this.init()
      if (!this.ctx) return
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.connect(gain)
      gain.connect(this.ctx.destination)

      const now = this.ctx.currentTime
      osc.type = 'sine'
      osc.frequency.setValueAtTime(800, now)
      osc.frequency.setValueAtTime(1200, now + 0.02)

      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04)

      osc.start(now)
      osc.stop(now + 0.04)
    } catch (e) {
      console.warn('AudioContext not allowed or not supported yet', e)
    }
  }
}
// Local SVG Icons for clean bundle and TS compliance
const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)
const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)
const Minus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)
const Heart = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)
const Phone = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)
const MessageSquare = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)
const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)
const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

// Register ScrollTrigger, Flip, and Draggable plugins
gsap.registerPlugin(ScrollTrigger, Flip, Draggable)

// ==========================================================================
// Assets Mapping (Paths point to public/New assets)
// ==========================================================================
const ASSETS_BASE = '/New assets/all assets without background/'

const ASSETS = {
  ingredients: {
    bunTop: ASSETS_BASE + 'Gemini_Generated_Image_yuii5gyuii5gyuii.png',
    bunBottom: ASSETS_BASE + 'Gemini_Generated_Image_6lnxus6lnxus6lnx.png',
    patty: ASSETS_BASE + 'Gemini_Generated_Image_725d67725d67725d.png',
    cheese: ASSETS_BASE + 'Gemini_Generated_Image_bnikx7bnikx7bnik.png',
    lettuce: ASSETS_BASE + 'Gemini_Generated_Image_naasornaasornaas.png',
    tomato: ASSETS_BASE + 'Gemini_Generated_Image_q1c4gnq1c4gnq1c4.png',
    onion: ASSETS_BASE + 'Gemini_Generated_Image_wbpkoswbpkoswbpk.png',
    pickle: ASSETS_BASE + 'Gemini_Generated_Image_5pputm5pputm5ppu.png',
  },
  stickers: {
    smiley: ASSETS_BASE + 'Gemini_Generated_Image_3evrd73evrd73evr.png',
    starGuy: ASSETS_BASE + 'Gemini_Generated_Image_3i0xdc3i0xdc3i0x.png',
    thumbsUp: ASSETS_BASE + 'Gemini_Generated_Image_49a2g749a2g749a2.png',
    kaBoom: ASSETS_BASE + '1783954199413-808-Gemini_Generated_Image_7asuym7asuym7asu.png',
    campfire: ASSETS_BASE + 'Gemini_Generated_Image_bzxvi1bzxvi1bzxv.png',
    heart: ASSETS_BASE + 'Gemini_Generated_Image_h8out5h8out5h8ou.png',
    bestSeller: ASSETS_BASE + 'Gemini_Generated_Image_ksyiorksyiorksyi.png',
    starburst: ASSETS_BASE + 'Gemini_Generated_Image_to92sgto92sgto92.png',
  },
  doodles: {
    arrow: ASSETS_BASE + 'Gemini_Generated_Image_w0rjbtw0rjbtw0rj.png',
    circle: ASSETS_BASE + 'Gemini_Generated_Image_x1is9mx1is9mx1is.png',
    scribble: ASSETS_BASE + 'Gemini_Generated_Image_z1747oz1747oz174.png',
    star: ASSETS_BASE + 'Gemini_Generated_Image_46jv9a46jv9a46jv.png',
    sparkle: ASSETS_BASE + 'Gemini_Generated_Image_64jd6a64jd6a64jd.png',
  },
  mascots: {
    waving: ASSETS_BASE + 'Gemini_Generated_Image_o72q2ko72q2ko72q.png',
    pointing: ASSETS_BASE + 'Gemini_Generated_Image_2vm7sw2vm7sw2vm7.png',
    burger: ASSETS_BASE + 'Gemini_Generated_Image_9a2tm79a2tm79a2t.png',
  },
  papers: {
    tornNotebook: ASSETS_BASE + 'Gemini_Generated_Image_vpn3ccvpn3ccvpn3.png',
    indexCard: ASSETS_BASE + 'Gemini_Generated_Image_tt61zstt61zstt61.png',
    tapeStrip: ASSETS_BASE + 'Gemini_Generated_Image_brc057brc057brc0.png',
  },
  sauces: {
    ketchupBottle: ASSETS_BASE + 'Gemini_Generated_Image_6imqs26imqs26imq.png',
    mustardBottle: ASSETS_BASE + 'Gemini_Generated_Image_dp5vbndp5vbndp5v.png',
    sauceSplash: ASSETS_BASE + 'Gemini_Generated_Image_lp5j1blp5j1blp5j.png',
    sauceSplatter: ASSETS_BASE + 'Gemini_Generated_Image_vmac95vmac95vmac.png',
  },
  ui: {
    deliveryScooter: ASSETS_BASE + 'Gemini_Generated_Image_g73o9ag73o9ag73o.png',
    mapPin: ASSETS_BASE + 'Gemini_Generated_Image_n572h6n572h6n572.png',
    alarmClock: ASSETS_BASE + 'Gemini_Generated_Image_o0wuw7o0wuw7o0wu.png',
    telephone: ASSETS_BASE + 'Gemini_Generated_Image_wzu8p0wzu8p0wzu8.png',
  },
  backgrounds: {
    greenSplats: ASSETS_BASE + 'Gemini_Generated_Image_8gddiq8gddiq8gdd.png',
    creamSplats: ASSETS_BASE + 'Gemini_Generated_Image_9kbkvn9kbkvn9kbk.png',
    redSplats: ASSETS_BASE + 'Gemini_Generated_Image_j2xbmaj2xbmaj2xb.png',
    yellowSplats: ASSETS_BASE + 'Gemini_Generated_Image_vdy4jivdy4jivdy4.png',
  },
  hero: {
    burgerDouble: ASSETS_BASE + 'Gemini_Generated_Image_5wsvvz5wsvvz5wsv.png',
    cupSoda: ASSETS_BASE + '1783954199412-853-Gemini_Generated_Image_c5fszoc5fszoc5fs.png',
    shakeMilk: ASSETS_BASE + 'Gemini_Generated_Image_m7f7e5m7f7e5m7f7.png',
    boxFries: ASSETS_BASE + '1783954199413-519-Gemini_Generated_Image_owl914owl914owl9.png',
  },
  // New creative assets (user-provided, white-bg keyed to transparent PNGs)
  creative: {
    scooterMascot: '/New assets/scooter_mascot.png',
    scooterMascotAlt: '/New assets/scooter_mascot_alt.png',
    chefMascot: '/New assets/chef_mascot.png',
    dottedArrow1: '/New assets/dotted_arrow_1.png',
    dottedArrow2: '/New assets/dotted_arrow_2.png',
    dottedArrow3: '/New assets/dotted_arrow_3.png',
    mustardDrip: '/New assets/mustard_dripping_seam.png',
    polaroidFrame1: '/New assets/polaroid_frame_1.png',
    polaroidFrame2: '/New assets/polaroid_frame_2.png',
    maskingTapeFlat: '/New assets/masking_tape_flat.png',
    maskingTapeIsolated: '/New assets/masking_tape_isolated.png',
    tornPaperCream: '/New assets/torn_paper_cream.png',
  }
}

// Interactive ingredients default prices & labels
const INGREDIENT_META = [
  { id: 'bunTop', label: 'Sesame Seed Crown', price: 0.50, img: ASSETS.ingredients.bunTop, group: 'bun' },
  { id: 'tomato', label: 'Juicy Tomato Slice', price: 0.30, img: ASSETS.ingredients.tomato, group: 'veg' },
  { id: 'onion', label: 'Crisp Onion Ring', price: 0.20, img: ASSETS.ingredients.onion, group: 'veg' },
  { id: 'pickle', label: 'Tangy Pickle Slice', price: 0.25, img: ASSETS.ingredients.pickle, group: 'veg' },
  { id: 'cheese', label: 'Melty Cheddar Cheese', price: 0.60, img: ASSETS.ingredients.cheese, group: 'cheese' },
  { id: 'patty', label: 'Double-Smashed Beef Patty', price: 1.80, img: ASSETS.ingredients.patty, group: 'meat' },
  { id: 'lettuce', label: 'Crunchy Iceberg Lettuce', price: 0.35, img: ASSETS.ingredients.lettuce, group: 'veg' },
  { id: 'bunBottom', label: 'Toasted Potato Base', price: 0.50, img: ASSETS.ingredients.bunBottom, group: 'bun' }
]

// New Diner Menu Items
const MENU_ITEMS = [
  {
    id: 'bacon-cheeseburger',
    title: 'Bacon Cheese',
    description: 'Double beef patty, crispy beef bacon, melted cheddar cheese, pickles, and grumble sauce.',
    price: 'BD 3.800',
    img: '/New assets/menu/bacon_cheeseburger.png',
    sticker: ASSETS.stickers.bestSeller,
    rotation: '-2deg',
    rounded: 'rounded-[24px_12px_28px_16px]'
  },
  {
    id: 'veggie-burger',
    title: 'Veggie Grumble',
    description: 'House-made crispy plant patty, fresh lettuce, tomato, sliced red onions, and pickle mustard.',
    price: 'BD 3.000',
    img: '/New assets/menu/veggie_burger.png',
    sticker: ASSETS.stickers.starGuy,
    rotation: '1.5deg',
    rounded: 'rounded-[14px_28px_16px_24px]'
  },
  {
    id: 'hot-dog',
    title: 'Diner Hot Dog',
    description: 'Jumbo grilled sausage, mustard, ketchup, sweet relish, and onions in a wobbly bun.',
    price: 'BD 2.400',
    img: '/New assets/menu/hot_dog.png',
    sticker: ASSETS.stickers.thumbsUp,
    rotation: '-1.5deg',
    rounded: 'rounded-[28px_16px_24px_12px]'
  },
  {
    id: 'buffalo-wings',
    title: 'Buffalo Wings',
    description: 'Tangy and spicy buffalo glazed crispy chicken wings served in a wobbly paper boat.',
    price: 'BD 3.200',
    img: '/New assets/menu/chicken_wings.png',
    sticker: ASSETS.stickers.kaBoom,
    rotation: '2deg',
    rounded: 'rounded-[12px_24px_18px_28px]'
  },
  {
    id: 'chicken-tenders',
    title: 'Chicken Tenders',
    description: 'Crispy hand-breaded golden chicken tenders served with a side of ketchup-mustard dip.',
    price: 'BD 2.800',
    img: '/New assets/menu/chicken_tenders.png',
    sticker: ASSETS.stickers.campfire,
    rotation: '-2deg',
    rounded: 'rounded-[20px_16px_28px_20px]'
  },
  {
    id: 'onion-rings',
    title: 'Onion Rings',
    description: 'Crunchy batter-fried golden onion rings served in a wobbly paper cone.',
    price: 'BD 1.800',
    img: '/New assets/menu/onion_rings.png',
    sticker: ASSETS.stickers.starburst,
    rotation: '1.5deg',
    rounded: 'rounded-[16px_28px_12px_24px]'
  },
  {
    id: 'mac-cheese',
    title: 'Diner Mac & Cheese',
    description: 'Creamy, cheesy oven-baked macaroni loaded with melted sharp cheddar cheese.',
    price: 'BD 2.200',
    img: '/New assets/menu/mac_and_cheese.png',
    sticker: ASSETS.stickers.heart,
    rotation: '-1deg',
    rounded: 'rounded-[28px_12px_16px_24px]'
  },
  {
    id: 'chocolate-shake',
    title: 'Chocolate Shake',
    description: 'Double-blended thick diner-style chocolate milkshake topped with cocoa dust.',
    price: 'BD 2.000',
    img: '/New assets/menu/chocolate_milkshake.png',
    sticker: ASSETS.stickers.smiley,
    rotation: '2.5deg',
    rounded: 'rounded-[12px_24px_18px_28px]'
  },
  {
    id: 'iced-tea',
    title: 'Sweet Iced Tea',
    description: 'Freshly brewed chilled sweetened black tea with a splash of fresh Bahraini lemon.',
    price: 'BD 1.200',
    img: '/New assets/menu/iced_tea.png',
    sticker: ASSETS.stickers.starburst,
    rotation: '-2deg',
    rounded: 'rounded-[24px_16px_20px_12px]'
  },
  {
    id: 'brownie-ice-cream',
    title: 'Brownie Drizzle',
    description: 'Warm chocolate fudge brownie topped with vanilla ice cream and chocolate drizzle.',
    price: 'BD 2.500',
    img: '/New assets/menu/brownie_ice_cream.png',
    sticker: ASSETS.stickers.bestSeller,
    rotation: '1deg',
    rounded: 'rounded-[16px_20px_24px_16px]'
  }
]

function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPreloaderActive, setIsPreloaderActive] = useState(true)
  
  // Hero Animation Refs
  const heroSectionRef = useRef<HTMLDivElement>(null)
  const heroBuildRef = useRef<HTMLDivElement>(null)
  
  // Signature Horizontal Scroll Refs
  const signatureSectionRef = useRef<HTMLDivElement>(null)
  const signatureScrollRef = useRef<HTMLDivElement>(null)
  
  // Interactive Stack Builder State
  const [activeLayers, setActiveLayers] = useState<string[]>([
    'bunTop', 'tomato', 'cheese', 'patty', 'lettuce', 'bunBottom'
  ])

  // Accordion FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const faqRefs = useRef<(HTMLDivElement | null)[]>([])

  // State to track window width for responsive fallback
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Smooth Scroll (Lenis) & GSAP Sync
  useEffect(() => {
    if (isPreloaderActive) return

    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    
    gsap.ticker.lagSmoothing(0)

    // Mobile scroll listener for custom scroll chomper
    const chomper = document.querySelector('.scroll-chomper-thumb') as HTMLElement
    const scrollContainer = signatureScrollRef.current?.parentElement

    const handleMobileScroll = () => {
      if (window.innerWidth <= 768 && scrollContainer && chomper) {
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth
        if (maxScroll > 0) {
          const progress = scrollContainer.scrollLeft / maxScroll
          chomper.style.transform = `translateX(${progress * 150}px) rotate(${progress * 720}deg)`
        }
      }
    }

    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleMobileScroll)
    }

    return () => {
      lenis.destroy()
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleMobileScroll)
      }
    }
  }, [isPreloaderActive])

  // Scroll Animations (GSAP)
  useEffect(() => {
    if (isPreloaderActive) return

    // Accessibility check: disable animations if prefers-reduced-motion is active
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const cursor = document.querySelector('.custom-cursor') as HTMLElement
    const onMouseMove = (e: MouseEvent) => {
      if (cursor) {
        gsap.to(cursor, {
          x: e.clientX - 16,
          y: e.clientY - 16,
          duration: 0.15,
          ease: 'power2.out',
          overwrite: 'auto'
        })
      }
    }

    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia()

      // Desktop layout animations (Hero pin and About reveal)
      mm.add('(min-width: 769px)', () => {
        const parent = document.getElementById('hero-about-parent')
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: parent,
            start: 'top top',
            end: '+=500%', // exactly 500vh for ultra-slow, smooth scroll build
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          }
        })

        // First half: Burger BUILDS on scroll down (ingredients assemble slowly)
        // Bottom bun slides up into place
        tl.fromTo('.build-bun-bottom', { y: 250, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0)
        // Lettuce pops from side
        tl.fromTo('.build-lettuce', { x: 200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.3)
        // Patty falls in from left
        tl.fromTo('.build-patty', { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.6)
        // Cheese melts down into place
        tl.fromTo('.build-cheese', { y: -150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.9)
        // Cheese drip appears
        tl.fromTo('.build-cheese-drip', { scaleY: 0, transformOrigin: 'top' }, { scaleY: 1, duration: 0.3, ease: 'power2.out' }, 1.1)
        // Tomato spins in from right
        tl.fromTo('.build-tomato', { x: 180, opacity: 0, rotation: -90 }, { x: 0, opacity: 1, rotation: 0, duration: 0.4, ease: 'power2.out' }, 1.3)
        // Onion bounces from left
        tl.fromTo('.build-onion', { x: -180, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 1.6)
        // Top bun drops from above last
        tl.fromTo('.build-bun-top', { y: -250, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 1.9)

        // Second half: About section rises and Hero moves away
        tl.to('#about', {
          y: '0%',
          rotateX: '0deg',
          scale: 1,
          ease: 'power2.out',
        }, 2.9)

        tl.to(heroSectionRef.current, {
          scale: 0.97,
          opacity: 0.92,
          filter: 'brightness(0.96)',
          ease: 'power2.out',
        }, 2.9)

        // Rotate Hero burger slightly during transition
        tl.to('.hero-scroll-tilt-burger', {
          rotation: 4,
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut'
        }, 2.9)

        // About card contents staggered 100ms apart (starting at 3.0)
        tl.fromTo('.about-title-part', 
          { y: 60, opacity: 0 }, 
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out' }, 
          3.0
        )
        tl.fromTo('.about-paragraph', 
          { y: 50, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, 
          3.2
        )
        tl.fromTo('.about-sticker-doodle', 
          { scale: 0, opacity: 0 }, 
          { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }, 
          3.3
        )
        tl.fromTo('.about-sheet', 
          { y: 60, opacity: 0, rotate: -5 }, 
          { y: 0, opacity: 1, rotate: -1.5, duration: 0.6, ease: 'back.out(1.2)' }, 
          3.4
        )
        tl.fromTo('.about-mascot', 
          { scale: 0, opacity: 0, rotate: 10 }, 
          { scale: 1, opacity: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.4)' }, 
          3.5
        )

        // Scroll Velocity Tilt: Burger rotates slightly on fast scrolls
        ScrollTrigger.create({
          trigger: parent,
          start: 'top top',
          end: '+=500%',
          onUpdate: (self) => {
            const vel = self.getVelocity()
            const rotation = Math.max(-3, Math.min(3, vel * 0.0015))
            gsap.to('.hero-scroll-tilt-burger', {
              rotation: rotation,
              duration: 0.4,
              ease: 'power2.out',
              overwrite: 'auto'
            })
          }
        })
      })

      // Mobile simple entry animation on load
      mm.add('(max-width: 768px)', () => {
        gsap.fromTo('.hero-build-mobile-stack > img',
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.2)' }
        )
      })

      // 2. Floating sticker parallax effect (independent, matches DOM triggers)
      gsap.utils.toArray<HTMLElement>('.floating-sticker').forEach((sticker) => {
        const speed = parseFloat(sticker.getAttribute('data-parallax-speed') || '0.15')
        gsap.to(sticker, {
          y: () => -window.innerHeight * speed,
          ease: 'none',
          scrollTrigger: {
            trigger: sticker,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        })
      })

      // Persistent infinite loops (Smile rotation, stickers floating, steam)
      gsap.to('.smile-rotate-inner', {
        rotation: 360,
        duration: 12,
        repeat: -1,
        ease: 'none'
      })

      gsap.utils.toArray<HTMLElement>('.floating-sticker').forEach((sticker) => {
        const inner = sticker.querySelector('.sticker-img-inner')
        if (inner) {
          gsap.to(inner, {
            y: 'random(-4, 4)',
            x: 'random(-3, 3)',
            rotation: 'random(-3, 3)',
            duration: 'random(4, 6)',
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        }
      })

      // Pinned horizontal scroll panel (Signature cards)
      mm.add('(min-width: 769px)', () => {
        gsap.to(signatureScrollRef.current, {
          x: () => -(signatureScrollRef.current?.scrollWidth || 0) + window.innerWidth * 0.9,
          ease: 'none',
          scrollTrigger: {
            trigger: signatureSectionRef.current,
            pin: true,
            scrub: true,
            start: 'top top',
            end: () => `+=${signatureScrollRef.current?.scrollWidth}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress
              const chomper = document.querySelector('.scroll-chomper-thumb') as HTMLElement
              if (chomper) {
                chomper.style.transform = `translateX(${progress * 150}px) rotate(${progress * 720}deg)`
              }
            }
          }
        })
      })

      // Feature showcase blocks clip-path wipe reveal
      gsap.utils.toArray<HTMLElement>('.reveal-card').forEach((card) => {
        gsap.fromTo(card,
          { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            }
          }
        )
      })

      // Reviews notes entrance stagger
      gsap.fromTo('.review-sticky-note',
        { opacity: 0, y: 60, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          stagger: 0.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#reviews',
            start: 'top 75%',
          }
        }
      )

      // Cheese drip transition scaleY at footer boundary
      gsap.fromTo('.footer-cheese-melt',
        { scaleY: 0.1 },
        {
          scaleY: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#footer',
            start: 'top bottom',
            end: 'top 20%',
            scrub: true,
          }
        }
      )

      // 4. Draggable Scrapbook Stickers
      Draggable.create('.draggable-sticker', {
        type: 'x,y',
        bounds: '#hero-about-parent',
        edgeResistance: 0.65,
        onPress: function() {
          SoundSynth.playBoing()
          gsap.to(this.target, { 
            scale: 1.15, 
            rotate: '+=5', 
            zIndex: 100,
            duration: 0.2 
          })
        },
        onRelease: function() {
          SoundSynth.playBoing()
          gsap.to(this.target, { 
            scale: 1.0, 
            rotate: '-=5', 
            duration: 0.3, 
            ease: 'elastic.out(1, 0.75)' 
          })
        }
      })

      // 5. 3D Card Hover Perspective Tilt for Signature items
      const cards = gsap.utils.toArray<HTMLElement>('.reveal-card')
      cards.forEach((card) => {
        const onCardMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect()
          const x = e.clientX - rect.left - rect.width / 2
          const y = e.clientY - rect.top - rect.height / 2
          const rotateX = -(y / (rect.height / 2)) * 12
          const rotateY = (x / (rect.width / 2)) * 12
          
          gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            transformPerspective: 800,
            scale: 1.04,
            duration: 0.25,
            ease: 'power2.out',
            overwrite: 'auto'
          })
        }
        
        const onCardLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.4,
            ease: 'power2.out',
            overwrite: 'auto'
          })
        }

        card.addEventListener('mousemove', onCardMove)
        card.addEventListener('mouseleave', onCardLeave)
      })

    }, containerRef)

    if (cursor) {
      window.addEventListener('mousemove', onMouseMove)
      
      const hoverables = document.querySelectorAll('a, button, [role="button"], .draggable-sticker, .toggle-ingredient-btn')
      hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
          gsap.to(cursor, {
            scale: 1.6,
            backgroundColor: 'var(--color-ketchup)',
            duration: 0.2
          })
        })
        el.addEventListener('mouseleave', () => {
          gsap.to(cursor, {
            scale: 1.0,
            backgroundColor: 'var(--color-mustard)',
            duration: 0.2
          })
        })
        el.addEventListener('click', () => {
          SoundSynth.playClick()
        })
      })
    }

    // Window resize observer to refresh GSAP positions
    const handleResize = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      ctx.revert()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [isMobile, isPreloaderActive])

  // Interactive toggle ingredient function
  const toggleIngredient = (id: string) => {
    let updatedLayers: string[]
    const isCurrentlyActive = activeLayers.includes(id)

    SoundSynth.playPlop()

    if (isCurrentlyActive) {
      // Remove layer (keep bottom bun)
      if (id === 'bunBottom') return
      updatedLayers = activeLayers.filter((l) => l !== id)
    } else {
      // Add layer (insert into chronological stack position matching INGREDIENT_META)
      const newStack: string[] = []
      INGREDIENT_META.forEach(item => {
        if (item.id === id || activeLayers.includes(item.id)) {
          newStack.push(item.id)
        }
      })
      updatedLayers = newStack
    }

    setActiveLayers(updatedLayers)

    // Trigger elastic bounce spring animation on target item after state updates
    setTimeout(() => {
      const element = document.querySelector(`.layer-item-${id}`)
      if (element) {
        gsap.fromTo(element,
          { scale: 0.6, rotate: -15, opacity: 0.6 },
          { 
            scale: 1, 
            rotate: () => Math.random() * 6 - 3, 
            opacity: 1,
            ease: 'elastic.out(1, 0.75)', 
            duration: 0.9 
          }
        )
      }
    }, 20)
  }

  // Reset the interactive stack builder
  const resetStack = () => {
    SoundSynth.playBoing()
    setActiveLayers(['bunBottom'])
  }

  // Randomize stack with bouncy stagger drops
  const randomizeStack = () => {
    SoundSynth.playBoing()
    const options = ['bunTop', 'tomato', 'onion', 'pickle', 'cheese', 'patty', 'lettuce']
    const newStack = ['bunBottom']
    
    // Choose 3 to 7 random ingredients
    const count = Math.floor(Math.random() * 5) + 3
    for (let i = 0; i < count; i++) {
      const randIng = options[Math.floor(Math.random() * options.length)]
      if (randIng === 'bunTop') continue
      newStack.push(randIng)
    }
    newStack.push('bunTop')

    // Chronologically sort matching metadata order (allows multiple beef/cheese)
    const orderedStack: string[] = []
    INGREDIENT_META.forEach(item => {
      const matches = newStack.filter(id => id === item.id)
      matches.forEach(() => orderedStack.push(item.id))
    })

    setActiveLayers(orderedStack)

    // Bounce-in drop animations targeting unique indices
    setTimeout(() => {
      orderedStack.forEach((_, index) => {
        const element = document.querySelector(`.layer-index-${index}`)
        if (element) {
          gsap.fromTo(element,
            { y: -300, scale: 0.5, rotate: -20, opacity: 0 },
            {
              y: ((orderedStack.length - 1 - index) - (orderedStack.length - 1) / 2) * -18,
              scale: 1,
              rotate: () => Math.random() * 6 - 3,
              opacity: 1,
              duration: 0.6,
              ease: 'bounce.out',
              delay: (orderedStack.length - 1 - index) * 0.06
            }
          )
        }
      })
    }, 20)
  }

  // Dynamic Grumble Scale Name
  const getGrumbleScaleName = () => {
    const pattiesCount = activeLayers.filter(l => l === 'patty').length
    const cheeseCount = activeLayers.filter(l => l === 'cheese').length
    const totalIngredients = activeLayers.length

    if (totalIngredients <= 2) return 'The Bare Bun 🥖'
    if (pattiesCount === 0) return 'The Veggie Grumble 🥬'
    if (pattiesCount === 1) {
      if (cheeseCount >= 2) return 'The Cheesy Single 🧀'
      return 'The Classic Grumble Single 🍔'
    }
    if (pattiesCount === 2) {
      if (cheeseCount >= 2) return 'The Bahraini Tower of Cheese 🧀🧀'
      return 'The Double Smash Monster 🍔🍔'
    }
    if (pattiesCount >= 3) {
      return 'THE GUT-BUSTER SMASH TOWER! 👑🔥'
    }
    return 'The Custom Stack 🛠️'
  }


  // Calculate current price total
  const totalPrice = activeLayers.reduce((total, id) => {
    const ing = INGREDIENT_META.find(item => item.id === id)
    return total + (ing ? ing.price : 0)
  }, 2.50) // base burger price includes grumble secret sauce + grill sear: $2.50 / BD 2.50

  // Accordion FAQ height animation using GSAP (not CSS transitions)
  const toggleAccordion = (index: number) => {
    const contentEl = faqRefs.current[index]
    if (!contentEl) return

    if (openFaq === index) {
      // Close currently open
      gsap.to(contentEl, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => setOpenFaq(null)
      })
      // Rotate chevron back
      gsap.to(`.faq-chevron-${index}`, { rotate: 0, duration: 0.4 })
    } else {
      // Close existing if open
      if (openFaq !== null) {
        const prevEl = faqRefs.current[openFaq]
        if (prevEl) {
          gsap.to(prevEl, { height: 0, opacity: 0, duration: 0.4, ease: 'power2.inOut' })
          gsap.to(`.faq-chevron-${openFaq}`, { rotate: 0, duration: 0.4 })
        }
      }

      // Open new
      setOpenFaq(index)
      contentEl.style.height = 'auto'
      const targetHeight = contentEl.scrollHeight
      contentEl.style.height = '0px'
      contentEl.style.opacity = '0'

      gsap.to(contentEl, {
        height: targetHeight,
        opacity: 1,
        duration: 0.45,
        ease: 'power2.out'
      })
      // Rotate chevron down
      gsap.to(`.faq-chevron-${index}`, { rotate: 180, duration: 0.4 })
    }
  }

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden selection:bg-ketchup selection:text-cream">
      
      {/* Custom Playful Scrapbook Cursor */}
      <div className="custom-cursor hidden md:block fixed pointer-events-none z-[99999] top-0 left-0 w-8 h-8 rounded-full border-3 border-ink bg-mustard shadow-[2px_2px_0px_var(--color-ink)] origin-center wobbly-button" />

      {/* Premium Full-Screen Morphing Preloader */}
      {isPreloaderActive && (
        <Preloader
          assets={ASSETS}
          heroBurgerRef={heroBuildRef}
          onComplete={() => setIsPreloaderActive(false)}
        />
      )}

      {/* Tactile Paper Overlay for Texture */}
      <div className="paper-overlay" />

      {/* SVG Filters definitions for hand-drawn wobble line styling */}
      <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="hand-drawn-wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="hand-drawn-wobble-button" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* GSAP Pinned Wrapper for Hero-to-About Transition */}
      <div id="hero-about-parent" className="relative w-full overflow-visible perspective-container">

        {/* ==========================================================================
           SCENE 01: HERO — "The Belly Noise & The Grumble Begins"
           ========================================================================== */}
        <div 
          ref={heroSectionRef} 
          id="hero" 
          className={`perspective-hero relative w-full ${isMobile ? 'min-h-[120vh]' : 'min-h-screen'} bg-paper`}
          style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: isPreloaderActive ? 0 : 1 }}
        >
        <div className="sticky top-0 w-full min-h-screen flex flex-col justify-between py-6 md:py-8">
          {/* Rotating stamp/seal badge */}
          <div className="absolute top-24 right-12 w-28 h-28 hidden md:block z-40 smile-rotate-inner pointer-events-none">
            <img src={ASSETS.stickers.smiley} alt="Rotatable smiley badge" className="w-full h-full filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
          </div>
          
          <div className="w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col justify-between min-h-[calc(100vh-4rem)]">
            
            {/* Header Navigation */}
            <header className="w-full flex flex-col sm:flex-row justify-between items-center gap-4 z-50">
              <a href="#hero" className="no-underline">
                <div className="font-poster text-2xl md:text-3xl text-cream bg-ketchup py-1.5 px-6 border-3 border-ink rounded-[12px_28px_16px_24px] shadow-[4px_4px_0px_var(--color-ink)] rotate-[-3deg] hover:rotate-[-1deg] hover:scale-105 transition-all wobbly">
                  grumble
                </div>
              </a>
              
              <nav className="flex gap-4 sm:gap-6 md:gap-8 items-center flex-wrap justify-center">
                <a href="#menu" className="font-body font-extrabold text-base md:text-lg text-ink hover:translate-y-[-2px] hover:text-ketchup transition-all duration-300 ease-out hover:underline decoration-3 decoration-ink decoration-offset-2">Menu</a>
                <a href="#about" className="font-body font-extrabold text-base md:text-lg text-ink hover:translate-y-[-2px] hover:text-ketchup transition-all duration-300 ease-out hover:underline decoration-3 decoration-ink decoration-offset-2">About</a>
                <a href="#reviews" className="font-body font-extrabold text-base md:text-lg text-ink hover:translate-y-[-2px] hover:text-ketchup transition-all duration-300 ease-out hover:underline decoration-3 decoration-ink decoration-offset-2">Reviews</a>
                <a href="#visit" className="font-body font-extrabold text-base md:text-lg text-ink hover:translate-y-[-2px] hover:text-ketchup transition-all duration-300 ease-out hover:underline decoration-3 decoration-ink decoration-offset-2">Visit</a>
              </nav>
            </header>

            {/* Hero Content Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-6 md:gap-12 items-center w-full my-auto py-12">
              
              {/* Left Column: Typography & CTAs */}
              <div className="flex flex-col items-start relative z-10 text-left">
                
                {/* WARNING Sticker Badge */}
                <div className="relative mb-6 rotate-[-4deg] wobbly z-20">
                  <div className="font-marker text-sm md:text-base text-cream bg-ketchup py-2 px-5 border-3 border-ink clip-path-[polygon(2%_8%,_98%_1%,_96%_90%,_4%_97%)]">
                    ⚠ WARNING: belly noises ahead!
                  </div>
                  {/* Washi tape holding warning */}
                  <div className="absolute -top-6 left-6 washi-tape-strip rotate-[-8deg] w-[70px] h-[20px] bg-tape opacity-90 border-x border-ink/10" />
                </div>

                {/* Bungee Headline */}
                <h1 className="font-poster text-6xl md:text-8xl lg:text-9xl leading-[0.85] tracking-tighter mb-4">
                  <span className="block text-ink">COMFORT</span>
                  <span className="block text-ketchup">FOOD.</span>
                </h1>

                {/* Spaced Tagline */}
                <p className="font-body text-xl md:text-2xl font-bold italic text-ink/80 mt-6 mb-8">
                  The way it used to be. But better.
                </p>

                {/* CTA Container with physical tape overlays */}
                <div className="flex gap-4 relative z-10">
                  <div className="rotate-[-2.5deg] wobbly-button">
                    <a href="#menu" className="inline-block font-body text-lg md:text-xl font-extrabold text-ink bg-mustard py-3 px-8 border-3 border-ink rounded-[14px_28px_12px_24px] shadow-[5px_5px_0px_var(--color-ink)] hover:translate-y-[-2px] hover:rotate-[1deg] hover:shadow-[7px_7px_0px_var(--color-ink)] transition-all">
                      View Menu
                    </a>
                  </div>

                  <div className="rotate-[2.5deg] wobbly-button">
                    <a href="#stack-builder" className="inline-block font-body text-lg md:text-xl font-extrabold text-cream bg-ketchup py-3 px-8 border-3 border-ink rounded-[24px_12px_28px_14px] shadow-[5px_5px_0px_var(--color-ink)] hover:translate-y-[-2px] hover:rotate-[-1deg] hover:shadow-[7px_7px_0px_var(--color-ink)] transition-all">
                      Order Now
                    </a>
                  </div>

                  {/* Overlapping washi tape on CTAs */}
                  <div className="absolute -bottom-4 -left-6 washi-tape-strip rotate-[18deg] w-[70px] h-[22px] bg-tape border-x border-ink/20 opacity-80 z-20" />
                </div>
              </div>

              {/* Right Column: Scroll-Driven Burger Build or Mobile Stack */}
              <div className="relative w-full h-[380px] md:h-[500px] flex justify-center items-center">
                
                {!isMobile ? (
                  /* Desktop: Pinned Scroll-Driven Stack (built inside fixed viewport wrapper) */
                  <div ref={heroBuildRef} className="hero-scroll-tilt-burger relative w-full max-w-[360px] h-[400px] flex items-center justify-center">
                    
                    {/* Top Bun */}
                    <div data-flip-id="bunTop" className="build-bun-top absolute w-[260px] z-10 bottom-[220px]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.ingredients.bunTop} alt="Sesame Crown" className="w-full h-auto object-contain filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
                    </div>

                    {/* Onion Ring */}
                    <div data-flip-id="onion" className="build-onion absolute w-[230px] z-9 bottom-[190px] rotate-[5deg]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.ingredients.onion} alt="Onion" className="w-full h-auto object-contain filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
                    </div>

                    {/* Tomato */}
                    <div data-flip-id="tomato" className="build-tomato absolute w-[220px] z-8 bottom-[165px] rotate-[-4deg]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.ingredients.tomato} alt="Tomato" className="w-full h-auto object-contain filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
                    </div>

                    {/* Melted Cheese */}
                    <div data-flip-id="cheese" className="build-cheese absolute w-[240px] z-7 bottom-[125px]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.ingredients.cheese} alt="Cheddar Cheese" className="w-full h-auto object-contain filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
                    </div>

                    {/* Patty */}
                    <div data-flip-id="patty" className="build-patty absolute w-[250px] z-6 bottom-[85px] rotate-[2deg]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.ingredients.patty} alt="Beef Patty" className="w-full h-auto object-contain filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
                    </div>

                    {/* Lettuce */}
                    <div data-flip-id="lettuce" className="build-lettuce absolute w-[245px] z-5 bottom-[60px] rotate-[-2deg]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.ingredients.lettuce} alt="Lettuce" className="w-full h-auto object-contain filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
                    </div>

                    {/* Bottom Bun */}
                    <div data-flip-id="bunBottom" className="build-bun-bottom absolute w-[255px] z-4 bottom-[30px]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.ingredients.bunBottom} alt="Toasted Base" className="w-full h-auto object-contain filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
                    </div>

                    {/* Cheese Melt Drip */}
                    <div className="build-cheese-drip absolute w-[100px] z-8 bottom-[90px] left-[130px]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible', opacity: 0 }}>
                      <img src={ASSETS.sauces.sauceSplash} alt="Cheese Drip" className="w-full h-auto object-contain filter drop-shadow-[2px_2px_0px_var(--color-ink)]" />
                    </div>

                    {/* Parallax elements */}
                    <div className="absolute -top-8 -right-4 w-28 rotate-[15deg] floating-sticker draggable-sticker cursor-grab hidden md:block" data-parallax-speed="0.2">
                      <img src={ASSETS.stickers.starGuy} alt="Star Character" className="w-full h-auto sticker-img-inner filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                    </div>
                    <div className="absolute bottom-4 -left-12 w-24 rotate-[-12deg] floating-sticker draggable-sticker cursor-grab hidden md:block" data-parallax-speed="0.1">
                      <img src={ASSETS.stickers.smiley} alt="Smiley sticker" className="w-full h-auto sticker-img-inner filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                    </div>

                  </div>
                ) : (
                  /* Mobile: Simple Pre-Stacked static representation with Flip attributes */
                  <div className="hero-build-mobile-stack relative w-[220px] h-[280px] flex items-center justify-center animate-bounce duration-[3000ms]" style={{ visibility: isPreloaderActive ? 'hidden' : 'visible' }}>
                    <img data-flip-id="bunTop" src={ASSETS.ingredients.bunTop} alt="Crown" className="absolute bottom-[170px] w-[180px] z-7 filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                    <img data-flip-id="tomato" src={ASSETS.ingredients.tomato} alt="Tomato" className="absolute bottom-[140px] w-[160px] z-6 filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                    <img data-flip-id="cheese" src={ASSETS.ingredients.cheese} alt="Cheese" className="absolute bottom-[105px] w-[170px] z-5 filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                    <img data-flip-id="patty" src={ASSETS.ingredients.patty} alt="Patty" className="absolute bottom-[75px] w-[175px] z-4 filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                    <img data-flip-id="lettuce" src={ASSETS.ingredients.lettuce} alt="Lettuce" className="absolute bottom-[55px] w-[170px] z-3 filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                    <img data-flip-id="bunBottom" src={ASSETS.ingredients.bunBottom} alt="Base" className="absolute bottom-[20px] w-[180px] z-2 filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                  </div>
                )}

              </div>
            </div>
            
            {/* Bottom Indicators */}
            <div className="w-full flex justify-between items-center text-sm z-30">
              <span className="font-body font-bold text-ink/65">MANAMA, BAHRAIN</span>
              <div className="flex flex-col items-center gap-1">
                <span className="font-marker text-ketchup text-sm animate-pulse">SCROLL DOWN</span>
                <ChevronDown className="w-5 h-5 text-ketchup animate-bounce" />
              </div>
              <span className="font-body font-bold text-ink/65">SINCE 2026</span>
            </div>

          </div>
        </div>
      </div>

      {/* 
         SCENE TRANSITION 1: Giant Mustard Paint stroke boundary breaker 
         Guides eye downward from Hero to About.
         Moved inside the About section to prevent clipping.
      */}

      {/* ==========================================================================
         SCENE 02: ABOUT — "Hey, We're Grumble!" (Collage layout)
         ========================================================================== */}
      <section 
        id="about" 
        className="relative lg:absolute lg:top-0 lg:left-0 w-full min-h-screen bg-paper-2 py-24 border-t-3 border-b-3 border-ink overflow-visible lg:transform lg:translate-y-full z-30 shadow-[0_-40px_80px_rgba(0,0,0,0.18)]"
      >
        {/* Sauce splash divider straddling the top border */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex justify-center z-40 pointer-events-none">
          <img 
            src={ASSETS.sauces.sauceSplash} 
            alt="Sauce smear" 
            className="w-[180px] md:w-[260px] rotate-[-5deg] filter drop-shadow-[4px_4px_0px_var(--color-ink)] opacity-90" 
          />
        </div>
        {/* Background decorative green splat (subtle low opacity) */}
        <div className="absolute top-10 left-[-5%] w-[400px] opacity-[0.12] pointer-events-none rotate-[20deg]">
          <img src={ASSETS.backgrounds.greenSplats} alt="" className="w-full h-auto" />
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          
          {/* Left Polaroid Photo (Red Box 1) - Desktop Only */}
          <div className="about-mascot hidden lg:block absolute left-[-110px] xl:left-[-160px] top-[40%] -translate-y-1/2 w-32 md:w-36 bg-cream border-3 border-ink p-2 pb-5 shadow-[4px_4px_0px_var(--color-ink)] rotate-[-8deg] hover:scale-105 transition-all z-20 hover:z-30">
            {/* Masking tape on chef polaroid */}
            <div className="absolute top-[-12px] left-[20%] w-16 rotate-[5deg] pointer-events-none">
              <img src={ASSETS.creative.maskingTapeIsolated} className="w-full h-auto" />
            </div>
            {/* Image window */}
            <div className="w-full aspect-square bg-[#1a1512] overflow-hidden relative border-2 border-ink">
              <img src={ASSETS.creative.chefMascot} className="w-full h-full object-cover scale-110 translate-y-1" alt="Chef Mascot" />
            </div>
            {/* Polaroid Caption */}
            <div className="text-center font-marker text-[11px] text-ink mt-2 uppercase tracking-wider">Our Chef!</div>
          </div>

          {/* Left side: Typographic scrawled headline */}
          <div className="flex flex-col items-start gap-4">
            <h2 className="font-poster text-5xl md:text-7xl leading-none flex flex-col items-start gap-2 select-none">
              <span className="about-title-part text-ink rotate-[-2deg]">hey,</span>
              <span className="about-title-part text-ketchup rotate-[1.5deg] ml-8 md:ml-16">we're</span>
              <span className="about-title-part text-mustard rotate-[-1deg] ml-16 md:ml-32">grumble!</span>
            </h2>
            
            <p className="about-paragraph font-body text-xl font-bold text-ink mt-6 text-left max-w-md">
              We aren't a corporate burger chain. We make messy, retro-inspired burgers that talk back. Big grumbles, happy bellies!
            </p>

            {/* Hand-drawn arrow pointing to date stamp sticker */}
            <div className="about-sticker-doodle relative mt-8 ml-12 hidden md:block">
              <img src={ASSETS.doodles.arrow} alt="Arrow Doodle" className="w-[110px] rotate-[140deg] filter drop-shadow-[2px_2px_0px_var(--color-ink)]" />
              <div className="absolute top-14 left-24 rotate-[6deg] wobbly select-none">
                <div className="bg-mustard text-ink text-sm font-poster border-2 border-ink px-4 py-2 rounded-lg shadow-[3px_3px_0px_var(--color-ink)]">
                  EST. 2026
                </div>
              </div>
            </div>
          </div>

          {/* Right side: Clean scrapbook layout with story card */}
          <div className="relative w-full min-h-[480px] flex items-center justify-center select-none">
            
            {/* Story Card (Torn paper card layout) */}
            <div className="about-sheet relative w-full max-w-md bg-cream border-3 border-ink p-8 shadow-[8px_8px_0px_var(--color-ink)] rotate-[-1deg] text-left hover:scale-[1.02] transition-transform z-10">
              
              {/* Real masking tape at top-center */}
              <div className="absolute top-[-14px] left-[38%] w-[100px] z-30 rotate-[-1deg] pointer-events-none select-none">
                <img src={ASSETS.creative.maskingTapeFlat} alt="" className="w-full h-auto opacity-90" />
              </div>
              
              <h3 className="font-poster text-2xl text-ketchup mb-4">THE STORY</h3>
              <p className="font-body text-base md:text-lg text-ink font-bold leading-relaxed mb-6">
                Grumble was born in Bahrain out of pure dissatisfaction with flat, cold, corporate patties. We wanted smash burgers that felt like poster art and tasted like molten cheese heaven.
              </p>
              
              <h4 className="font-poster text-xl text-ink mb-2">THE RULE</h4>
              <p className="font-body text-base text-ink/80 italic font-bold">
                "More crunch, more grease, more paper napkins. Keep it wobbly!"
              </p>
              
              <div className="text-right mt-6">
                <span className="font-marker text-lg text-ketchup">- The Grumble Crew</span>
              </div>

              {/* Heart sticker attached to story card */}
              <div className="absolute bottom-[-16px] left-8 w-14 rotate-[-12deg] draggable-sticker cursor-grab z-20">
                <img src={ASSETS.stickers.heart} alt="Heart" className="w-full h-auto filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
              </div>
            </div>

          </div>

          {/* Right Polaroid Photo (Red Box 2) - Desktop Only */}
          <div className="about-mascot hidden lg:block absolute right-[-110px] xl:right-[-160px] top-[40%] -translate-y-1/2 w-36 md:w-40 bg-cream border-3 border-ink p-2.5 pb-6 shadow-[5px_5px_0px_var(--color-ink)] rotate-[6deg] hover:scale-105 transition-all z-20 hover:z-30">
            {/* Masking tape on scooter polaroid */}
            <div className="absolute top-[-14px] right-[25%] w-18 rotate-[-6deg] pointer-events-none">
              <img src={ASSETS.creative.maskingTapeFlat} className="w-full h-auto" />
            </div>
            {/* Image window */}
            <div className="w-full aspect-square bg-[#1a1512] overflow-hidden relative border-2 border-ink">
              <img src={ASSETS.creative.scooterMascot} className="w-full h-full object-cover" alt="Scooter Mascot" />
            </div>
            {/* Polaroid Caption */}
            <div className="text-center font-marker text-[11px] text-ink mt-2.5 uppercase tracking-wider">Yalla Habibi!</div>
          </div>

          {/* Mobile-only mascots grid — stacked below columns */}
          <div className="lg:hidden flex justify-center gap-6 mt-8 w-full z-20">
            {/* Chef Polaroid */}
            <div className="w-28 bg-cream border-3 border-ink p-1.5 pb-4 shadow-[3px_3px_0px_var(--color-ink)] rotate-[-6deg]">
              <div className="w-full aspect-square bg-[#1a1512] overflow-hidden relative border-2 border-ink">
                <img src={ASSETS.creative.chefMascot} className="w-full h-full object-cover scale-110 translate-y-1" alt="" />
              </div>
              <div className="text-center font-marker text-[9px] text-ink mt-1 uppercase">Our Chef!</div>
            </div>
            {/* Scooter Polaroid */}
            <div className="w-32 bg-cream border-3 border-ink p-2 pb-5 shadow-[4px_4px_0px_var(--color-ink)] rotate-[4deg]">
              <div className="w-full aspect-square bg-[#1a1512] overflow-hidden relative border-2 border-ink">
                <img src={ASSETS.creative.scooterMascot} className="w-full h-full object-cover" alt="" />
              </div>
              <div className="text-center font-marker text-[9px] text-ink mt-1.5 uppercase">Yalla Habibi!</div>
            </div>
          </div>

        </div>
      </section>

      </div>

      {/* 
         SCENE TRANSITION 2: Clean visual divider
      */}
      <div className="scene-divider relative flex justify-start items-center pl-8 md:pl-24">
        {/* Removed decorative thumbsUp sticker to eliminate asset dumping */}
      </div>

      {/* ==========================================================================
         SCENE 03: SIGNATURE ITEMS — "The Collision" (Menu carousel)
         ========================================================================== */}
      <section 
        ref={signatureSectionRef} 
        id="menu" 
        className="relative w-full min-h-screen bg-cream py-10 md:py-12 overflow-hidden border-b-3 border-ink flex flex-col justify-center"
      >
        {/* Retro Diner Sticker illustration overlay */}
        <div className="absolute right-6 top-6 w-24 h-24 hidden lg:block rotate-12 select-none z-10">
          <img src="/New assets/menu/retro_diner_sticker.png" alt="Retro Diner" className="w-full h-auto filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
        </div>

        <div className="max-w-6xl mx-auto w-full px-6 md:px-12 mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 relative z-10">
          <div>
            {/* Title Badge overlay */}
            <div className="inline-block bg-ketchup text-cream font-poster text-xs py-1 px-2.5 border-2 border-ink shadow-[2px_2px_0px_var(--color-ink)] rotate-[-4deg] mb-2">
              Bahrain's Best
            </div>
            
            <h2 className="font-poster text-4xl md:text-5xl text-ink text-left">
              SIGNATURE ITEMS
            </h2>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-1">
            <span className="font-marker text-ketchup text-base rotate-[3deg]">made fresh every single day!</span>
            
            {/* Scroll Indicator with chomping burger/scooter */}
            <div className="scroll-chomper-bar relative w-48 h-8 bg-paper-2 border-3 border-ink rounded-full overflow-hidden mt-1 hidden md:block">
              <div className="scroll-chomper-thumb absolute top-[2px] left-0 w-8 h-6 bg-ketchup rounded-full border-r-3 border-ink flex items-center justify-center text-sm font-bold text-cream select-none transition-transform duration-75">
                🍔
              </div>
            </div>
          </div>
        </div>

        {/* Pinned horizontal scrolling cards container */}
        <div className="relative w-full overflow-x-auto md:overflow-x-hidden select-none px-6 md:px-12 pt-10 pb-6">
          <div 
            ref={signatureScrollRef} 
            className="flex gap-6 md:gap-8 flex-nowrap w-max md:pl-12"
          >
            
            {MENU_ITEMS.map((item, index) => (
              <div 
                key={item.id} 
                className={`reveal-card relative w-[280px] md:w-[310px] bg-paper border-3 border-ink p-4 ${item.rounded} shadow-[8px_8px_0px_var(--color-ink)] hover:scale-[1.04] transition-all duration-300 flex flex-col ${index === MENU_ITEMS.length - 1 ? 'mr-12 md:mr-24' : ''}`}
                style={{ transform: `rotate(${item.rotation})` }}
              >
                {/* Sticker badge */}
                <div className="absolute -top-7 -left-7 w-20 z-20 rotate-[-12deg] wobbly hover:scale-110 transition-transform">
                  <img src={item.sticker} alt="" className="w-full h-auto filter drop-shadow-[3px_3px_0px_var(--color-ink)]" />
                </div>
                
                <div className="w-full h-32 md:h-36 bg-cream border-2 border-ink rounded-xl overflow-hidden mb-3 relative flex items-center justify-center p-2">
                  <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain" />
                </div>

                <h3 className="font-poster text-lg md:text-xl text-ink text-left mb-1.5">{item.title}</h3>
                <p className="font-body text-xs font-bold text-ink/75 text-left mb-3 flex-grow leading-snug">
                  {item.description}
                </p>

                <div className="flex justify-between items-center mt-auto pt-2 border-t border-ink/5">
                  <span className="font-poster text-lg text-ketchup">{item.price}</span>
                  <a href="#stack-builder" className="font-body font-extrabold text-xs text-cream bg-ink px-3.5 py-1.5 border-2 border-ink rounded-lg hover:bg-ketchup hover:text-cream transition-colors wobbly-button">
                    GIMME!
                  </a>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* 
         SCENE TRANSITION 3: Doodle arrow breaking boundary between Menu and Stack
      */}
      <div className="scene-divider relative flex justify-end items-center pr-12 md:pr-48">
        <img 
          src={ASSETS.doodles.arrow} 
          alt="Arrow pointing down" 
          className="absolute -top-12 w-28 rotate-[250deg] z-20 filter drop-shadow-[2px_2px_0px_var(--color-ink)]" 
        />
      </div>

      {/* ==========================================================================
         SCENE 04: STACK YOUR OWN — Build Your Burger (Interactive stack)
         ========================================================================== */}
      <section 
        id="stack-builder" 
        className="relative w-full min-h-screen bg-paper py-24 border-b-3 border-ink overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Visual Exploded Burger Stack */}
          <div className="relative w-full min-h-[500px] bg-cream border-3 border-ink p-8 rounded-[16px_28px_12px_24px] shadow-[10px_10px_0px_var(--color-ink)] flex flex-col items-center justify-between wobbly">
            
            <div className="w-full flex justify-between items-center border-b-2 border-ink/10 pb-3 mb-6 select-none">
              <h3 className="font-poster text-xl text-ink">LIVE PREVIEW</h3>
              <span className="font-marker text-ketchup text-sm animate-pulse">interactive!</span>
            </div>

            {/* Interactive layers stack */}
            <div className="relative w-full h-[340px] flex flex-col justify-center items-center cursor-grab active:cursor-grabbing overflow-hidden rounded-lg">
              {activeLayers.map((layerId, index) => {
                const ing = INGREDIENT_META.find(item => item.id === layerId)
                if (!ing) return null
                const offsetIndex = activeLayers.length - 1 - index
                return (
                  <div
                    key={`${layerId}-${index}`}
                    className={`layer-item-${layerId} layer-index-${index} stack-layer-anim w-36 md:w-44 select-none absolute`}
                    style={{
                      zIndex: activeLayers.length - 1 - index + 10,
                      transform: `translateY(${(offsetIndex - (activeLayers.length - 1) / 2) * -18}px) scale(1) rotate(${(index % 2 === 0 ? 1 : -1) * 1.5}deg)`,
                      opacity: 1,
                      pointerEvents: 'auto'
                    }}
                  >
                    <img 
                      src={ing.img} 
                      alt={ing.label} 
                      className="w-full h-auto object-contain filter drop-shadow-[3px_3px_0px_var(--color-ink)]" 
                    />
                  </div>
                )
              })}
            </div>

            {/* BanhMì Vietnam-style anatomy dotted pointer labels */}
            {activeLayers.length >= 3 && (
              <div className="anatomy-pointers absolute inset-0 pointer-events-none hidden lg:block" aria-hidden="true">
                {/* Left pointer — points to the top-most non-bun ingredient */}
                {(() => {
                  const topIng = INGREDIENT_META.find(item => item.id === (activeLayers[1] || activeLayers[0]))
                  return topIng ? (
                    <div className="anatomy-pointer-left absolute top-[80px] left-[-70px] flex items-center gap-1">
                      <div className="anatomy-label bg-cream/90 border-2 border-ink px-3 py-1 rounded-lg shadow-[2px_2px_0px_var(--color-ink)] rotate-[-4deg]">
                        <span className="font-marker text-[11px] text-ketchup whitespace-nowrap">{topIng.label}</span>
                      </div>
                      <img src={ASSETS.creative.dottedArrow1} alt="" className="w-16 h-auto rotate-[15deg] opacity-70" />
                    </div>
                  ) : null
                })()}
                {/* Right pointer — points to a middle ingredient */}
                {(() => {
                  const midIdx = Math.floor(activeLayers.length / 2)
                  const midIng = INGREDIENT_META.find(item => item.id === activeLayers[midIdx])
                  return midIng ? (
                    <div className="anatomy-pointer-right absolute top-[160px] right-[-70px] flex flex-row-reverse items-center gap-1">
                      <div className="anatomy-label bg-cream/90 border-2 border-ink px-3 py-1 rounded-lg shadow-[2px_2px_0px_var(--color-ink)] rotate-[3deg]">
                        <span className="font-marker text-[11px] text-mustard whitespace-nowrap">{midIng.label}</span>
                      </div>
                      <img src={ASSETS.creative.dottedArrow2} alt="" className="w-16 h-auto rotate-[-160deg] opacity-70 scale-x-[-1]" />
                    </div>
                  ) : null
                })()}
                {/* Bottom-left pointer — points to the base bun */}
                {activeLayers.includes('bunBottom') && (
                  <div className="anatomy-pointer-bottom absolute bottom-[60px] left-[-60px] flex items-center gap-1">
                    <div className="anatomy-label bg-cream/90 border-2 border-ink px-3 py-1 rounded-lg shadow-[2px_2px_0px_var(--color-ink)] rotate-[-2deg]">
                      <span className="font-marker text-[11px] text-pickle whitespace-nowrap">Toasted Potato Base</span>
                    </div>
                    <img src={ASSETS.creative.dottedArrow3} alt="" className="w-14 h-auto rotate-[30deg] opacity-70" />
                  </div>
                )}
              </div>
            )}

            {/* Bottom arrow annotation doodle */}
            <div className="absolute top-24 left-[-45px] w-24 rotate-[6deg] hidden lg:block">
              <img src={ASSETS.doodles.arrow} alt="Pointing Arrow" className="w-full h-auto filter drop-shadow-[1.5px_1.5px_0px_var(--color-ink)] rotate-[30deg]" />
              <span className="absolute top-12 left-0 font-marker text-xs text-ketchup rotate-[-12deg] w-28 text-center leading-none">stack 'em high!</span>
            </div>

            {/* Right arrow pointing to cheese drip */}
            <div className="absolute bottom-[200px] right-[-65px] w-24 hidden lg:block">
              <img src={ASSETS.doodles.arrow} alt="Pointing Arrow" className="w-full h-auto filter drop-shadow-[1.5px_1.5px_0px_var(--color-ink)] rotate-[-110deg] scale-y-[-1]" />
              <span className="absolute top-10 left-6 font-marker text-xs text-mustard rotate-[8deg] w-28 text-center leading-none">cheesy melt!</span>
            </div>

          </div>

          {/* Right Column: Toggles & Receipt Tally */}
          <div className="flex flex-col items-start text-left relative z-10 w-full">
            
            {/* Dynamic Grumble Scale Name */}
            <div className="relative mb-6 rotate-[-2.5deg] wobbly z-20">
              <div className="font-poster text-sm md:text-base text-cream bg-ketchup py-2.5 px-6 border-3 border-ink rounded-lg shadow-[3px_3px_0px_var(--color-ink)]">
                🍔 STACK LEVEL: {getGrumbleScaleName()}
              </div>
            </div>

            <h2 className="font-poster text-4xl md:text-6xl text-ink mb-4">STACK YOUR OWN</h2>
            <p className="font-body text-lg font-bold text-ink/80 mb-8 leading-relaxed">
              Add layers, strip 'em down. Click an ingredient to toggle it. Make a double patty, double cheese monster, and watch the receipt update.
            </p>

            {/* Layers Toggles Container */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full mb-6">
              {INGREDIENT_META.map((ing) => {
                const isActive = activeLayers.includes(ing.id)
                return (
                  <button
                    key={ing.id}
                    onClick={() => toggleIngredient(ing.id)}
                    className={`font-body font-extrabold text-sm py-2.5 px-4 border-2 border-ink rounded-lg flex items-center justify-between transition-all wobbly-button toggle-ingredient-btn ${
                      isActive 
                        ? 'bg-mustard text-ink shadow-[2px_2px_0px_var(--color-ink)] translate-y-[1px]' 
                        : 'bg-cream text-ink/75 hover:bg-paper-2 hover:text-ink shadow-[4px_4px_0px_var(--color-ink)]'
                    }`}
                  >
                    <span>{ing.id === 'bunTop' ? 'Crown' : ing.id === 'bunBottom' ? 'Base' : ing.id.charAt(0).toUpperCase() + ing.id.slice(1)}</span>
                    {isActive ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>
                )
              })}
            </div>

            {/* Control Actions (Randomize / Reset) */}
            <div className="flex flex-col sm:flex-row gap-4 w-full mb-8 z-10">
              <button
                onClick={randomizeStack}
                className="flex-1 font-body font-extrabold text-sm py-3 px-5 border-2 border-ink rounded-lg bg-mustard text-ink hover:translate-y-[-1px] shadow-[4px_4px_0px_var(--color-ink)] hover:shadow-[5px_5px_0px_var(--color-ink)] transition-all wobbly-button"
              >
                🔀 Randomize Stack
              </button>
              <button
                onClick={resetStack}
                className="flex-1 font-body font-extrabold text-sm py-3 px-5 border-2 border-ink rounded-lg bg-cream text-ink hover:translate-y-[-1px] shadow-[4px_4px_0px_var(--color-ink)] hover:shadow-[5px_5px_0px_var(--color-ink)] transition-all wobbly-button"
              >
                🧹 Clean Plate (Reset)
              </button>
            </div>

            {/* Receipt Summary Card */}
            <div className="relative w-full bg-cream border-3 border-ink p-6 rounded-md shadow-[6px_6px_0px_var(--color-ink)] rotate-[1deg] flex flex-col font-mono text-ink text-sm max-w-md wobbly">
              
              {/* Torn paper texture indicator */}
              <div className="absolute top-[-8px] left-0 w-full h-3 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-ink/30 via-transparent to-transparent pointer-events-none" />
              
              <div className="text-center font-bold text-base border-b-2 border-dashed border-ink/20 pb-2 mb-4">
                *** GRUMBLE RECEIPT ***
              </div>

              <div className="flex flex-col gap-2 mb-4">
                <div className="flex justify-between font-bold">
                  <span>Base Smash Bundle</span>
                  <span>BD 2.500</span>
                </div>
                
                {/* Active items tally list mapping over activeLayers directly */}
                {activeLayers.map((layerId, index) => {
                  const ing = INGREDIENT_META.find(item => item.id === layerId)
                  if (!ing) return null
                  return (
                    <div key={`${layerId}-${index}`} className="flex justify-between pl-4 text-xs font-semibold text-ink/80">
                      <span>+ {ing.label}</span>
                      <span>BD {ing.price.toFixed(3)}</span>
                    </div>
                  )
                })}
              </div>

              <div className="border-t-2 border-dashed border-ink/20 pt-3 flex justify-between font-poster text-lg text-ketchup">
                <span>TOTAL:</span>
                <span>BD {totalPrice.toFixed(3)}</span>
              </div>

              <div className="text-center text-xs text-ink/50 mt-4 italic font-bold">
                Thank you for grumbling!
              </div>

              {/* Ka-Boom sticker attached to receipt */}
              <div className="absolute bottom-[-18px] right-[-15px] w-20 rotate-[-12deg] z-20">
                <img src={ASSETS.stickers.kaBoom} alt="Ka-Boom sticker" className="w-full h-auto filter drop-shadow-[2.5px_2.5px_0px_var(--color-ink)]" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 
         SCENE TRANSITION 4: Clean divider (Removed campfire sticker to prevent asset dumping)
      */}
      <div className="scene-divider relative flex justify-start items-center pl-12 md:pl-36">
        {/* Divider remains clean without floating elements */}
      </div>

      {/* ==========================================================================
         SCENE 05: REVIEWS — "Why People Love Us" (Sticky note collage)
         ========================================================================== */}
      <section 
        id="reviews" 
        className="relative w-full min-h-screen bg-paper-2 py-24 border-t-3 border-b-3 border-ink overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col items-center">
          
          <div className="text-center mb-16 relative">
            <h2 className="font-poster text-4xl md:text-6xl text-ink leading-tight select-none">
              THE GRUMBLE REVIEWS
            </h2>
            <p className="font-marker text-ketchup text-xl rotate-[-2deg] mt-3">
              read 'em &amp; weep! (happy tears only)
            </p>
          </div>

          {/* Staggered sticky notes reviews cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-20 relative z-10">
            
            {/* REVIEW 1: sticky note */}
            <div className="review-sticky-note bg-cream border-3 border-ink p-8 shadow-[6px_6px_0px_var(--color-ink)] rounded-[4px_16px_8px_12px] rotate-[-3.5deg] hover:scale-[1.04] hover:rotate-0 transition-all flex flex-col justify-between h-full min-h-[260px] text-left wobbly">
              <p className="font-body text-base font-bold text-ink italic leading-relaxed">
                "The double smash patties had these insane crispy edges, and the cheddar melt was actually gooey. The best wobbly bun in Bahrain!"
              </p>
              
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-ink/10">
                <span className="font-marker text-sm text-ketchup">@Jassim.BH</span>
                {/* 5-star hand-drawn sticker ratings */}
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={ASSETS.doodles.star} alt="★" className="w-4 h-4 filter drop-shadow-[0.5px_0.5px_0px_var(--color-ink)]" />
                  ))}
                </div>
              </div>
            </div>

            {/* REVIEW 2: sticky note */}
            <div className="review-sticky-note bg-cream border-3 border-ink p-8 shadow-[6px_6px_0px_var(--color-ink)] rounded-[12px_4px_16px_8px] rotate-[2.5deg] hover:scale-[1.04] hover:rotate-0 transition-all flex flex-col justify-between h-full min-h-[260px] text-left wobbly">
              <p className="font-body text-base font-bold text-ink italic leading-relaxed">
                "We stacked our own with double pickles, double cheese, and double secret sauce. It was a beautiful, wobbly mess. 10/10 grumbles!"
              </p>
              
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-ink/10">
                <span className="font-marker text-sm text-ketchup">@Sara_Eats</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={ASSETS.doodles.star} alt="★" className="w-4 h-4 filter drop-shadow-[0.5px_0.5px_0px_var(--color-ink)]" />
                  ))}
                </div>
              </div>
            </div>

            {/* REVIEW 3: sticky note */}
            <div className="review-sticky-note bg-cream border-3 border-ink p-8 shadow-[6px_6px_0px_var(--color-ink)] rounded-[8px_12px_4px_16px] rotate-[-2deg] hover:scale-[1.04] hover:rotate-0 transition-all flex flex-col justify-between h-full min-h-[260px] text-left wobbly">
              <p className="font-body text-base font-bold text-ink italic leading-relaxed">
                "Finally, a burger joint in Bahrain that doesn't feel like a sterile lab. Bungee text, wobbly stickers, and absolutely legendary food."
              </p>
              
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-ink/10">
                <span className="font-marker text-sm text-ketchup">@GrumbleFan</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={ASSETS.doodles.star} alt="★" className="w-4 h-4 filter drop-shadow-[0.5px_0.5px_0px_var(--color-ink)]" />
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Infinite Horizontal Marquee beneath reviews */}
          <div className="marquee-container w-full max-w-5xl rotate-[1.5deg] wobbly shadow-[4px_4px_0px_var(--color-ink)]">
            <div className="marquee-content font-poster text-xl tracking-wider py-1.5 uppercase select-none">
              <span>★ made with grumbles, not complaints ★</span>
              <span>no cutlery allowed ★</span>
              <span>messy fingers guaranteed ★</span>
              <span>comfort food the way it was meant to be ★</span>
              <span>crunchy edges only ★</span>
            </div>
            {/* Repeated marquee content to ensure seamless loop */}
            <div className="marquee-content font-poster text-xl tracking-wider py-1.5 uppercase select-none" aria-hidden="true">
              <span>★ made with grumbles, not complaints ★</span>
              <span>no cutlery allowed ★</span>
              <span>messy fingers guaranteed ★</span>
              <span>comfort food the way it was meant to be ★</span>
              <span>crunchy edges only ★</span>
            </div>
          </div>

        </div>

        {/* Mascot holding burger peeking behind elements */}
        <div className="absolute bottom-[-10px] left-[-30px] w-48 md:w-56 pointer-events-none z-0 rotate-[10deg] opacity-75">
          <img src={ASSETS.mascots.burger} alt="" className="w-full h-auto filter drop-shadow-[4px_4px_0px_var(--color-ink)]" />
        </div>
      </section>

      {/* 
         SCENE TRANSITION 5: Clean divider (Removed starburst sticker)
      */}
      <div className="scene-divider relative flex justify-center items-center">
        {/* Divider remains clean without floating elements */}
      </div>

      {/* ==========================================================================
         SCENE 06: VISIT US — The Road Out (Bahrain location)
         ========================================================================== */}
      <section 
        id="visit" 
        className="relative w-full min-h-screen bg-paper py-24 overflow-hidden"
      >
        {/* Background decorative yellow splat (subtle low opacity) */}
        <div className="absolute top-[20%] right-[-5%] w-[450px] opacity-[0.12] pointer-events-none rotate-[-15deg]">
          <img src={ASSETS.backgrounds.yellowSplats} alt="" className="w-full h-auto" />
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          
          {/* Left Column: Road Map Poster Frame */}
          <div className="relative w-full bg-cream border-3 border-ink p-6 rounded-[24px_16px_28px_12px] shadow-[10px_10px_0px_var(--color-ink)] rotate-[-2deg] flex flex-col justify-center items-center wobbly">
            
            {/* Washi tape at top of map */}
            <div className="absolute top-[-14px] left-[35%] w-[120px] h-[28px] washi-tape-strip rotate-[-2deg]" />
            
            <div className="w-full aspect-[16/9] bg-paper-2 border-2 border-ink rounded-lg overflow-hidden relative mb-4">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114631.57945391307!2d50.51034458315181!3d26.21639804245781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49af870e28cfbb%3A0x334fe8923a17e089!2sManama%2C%20Bahrain!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                className="w-full h-full border-0 filter invert-[0.1] sepia-[0.35] contrast-[0.9] hue-rotate-[320deg]" 
                allowFullScreen={false} 
                loading="lazy"
                title="Grumble Bahrain Location"
              />
            </div>

            <div className="w-full flex justify-between items-center select-none pt-2">
              <span className="font-marker text-lg text-ink">Grumble HQ - Block 338, Bahrain</span>
              {/* Map pin sticker */}
              <div className="w-12 rotate-[12deg] hover:scale-110 transition-transform">
                <img src={ASSETS.ui.mapPin} alt="Pin" className="w-full h-auto filter drop-shadow-[2px_2px_0px_var(--color-ink)]" />
              </div>
            </div>

          </div>

          {/* Right Column: Hours & Delivery cards */}
          <div className="flex flex-col items-start text-left gap-8">
            <div>
              <h2 className="font-poster text-4xl md:text-6xl text-ink leading-none mb-3">FIND US</h2>
              <p className="font-body text-base md:text-lg font-bold text-ink/80">
                Roll down to our cozy scrawled corner in Block 338. Look for the neon warning tag and follow the aroma of crispy smashed edges!
              </p>
            </div>

            {/* Hours card (Index card style) */}
            <div className="relative w-full bg-cream border-3 border-ink p-6 rounded-[8px_8px_24px_16px] shadow-[6px_6px_0px_var(--color-ink)] rotate-[1.5deg] wobbly">
              <div className="absolute top-[-12px] right-8 w-16 rotate-[-8deg] pointer-events-none">
                <img src={ASSETS.ui.alarmClock} alt="Alarm Clock" className="w-full h-auto filter drop-shadow-[2px_2px_0px_var(--color-ink)]" />
              </div>

              <h3 className="font-poster text-xl text-ketchup mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-ketchup" /> OPENING HOURS
              </h3>
              
              <ul className="font-body font-bold text-base text-ink/90 flex flex-col gap-2">
                <li className="flex justify-between border-b border-dashed border-ink/20 pb-1">
                  <span>Sat - Wed:</span>
                  <span>12:00 PM - 11:30 PM</span>
                </li>
                <li className="flex justify-between border-b border-dashed border-ink/20 pb-1">
                  <span>Thu - Fri:</span>
                  <span>12:00 PM - 01:30 AM</span>
                </li>
                <li className="flex justify-between text-ketchup">
                  <span>Sunday:</span>
                  <span>Belly Rest (CLOSED)</span>
                </li>
              </ul>
            </div>

            {/* Delivery banner card */}
            <div className="relative w-full bg-mustard border-3 border-ink p-6 rounded-[16px_12px_8px_24px] shadow-[6px_6px_0px_var(--color-ink)] rotate-[-1deg] wobbly flex items-center justify-between gap-4">
              
              {/* Scooter animation loop */}
              <div className="w-20 shrink-0 select-none animate-bounce duration-[2500ms]">
                <img src={ASSETS.ui.deliveryScooter} alt="Scooter" className="w-full h-auto filter drop-shadow-[2.5px_2.5px_0px_var(--color-ink)]" />
              </div>

              <div className="flex-grow">
                <h4 className="font-poster text-lg text-ink mb-1">WE SHIP WOBBLY!</h4>
                <p className="font-body text-sm font-bold text-ink/80 leading-snug">
                  Get your smash tower delivered directly. Hit us on WhatsApp to order instantly.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Accordion FAQ block */}
        <div className="max-w-3xl mx-auto mt-24 text-left border-t-3 border-ink pt-16">
          <h3 className="font-poster text-3xl text-ink text-center mb-10">FREQUENTLY GRUMBLED</h3>
          
          <div className="flex flex-col gap-4">
            
            {/* FAQ 01 */}
            <div className="border-3 border-ink rounded-lg bg-cream shadow-[4px_4px_0px_var(--color-ink)] overflow-hidden wobbly">
              <button 
                onClick={() => toggleAccordion(0)}
                className="w-full py-4 px-6 font-poster text-base md:text-lg text-ink hover:text-ketchup transition-colors flex justify-between items-center text-left"
              >
                <span>WHY IS IT CALLED GRUMBLE?</span>
                <ChevronDown className="faq-chevron-0 w-5 h-5 text-ink transition-transform duration-300" />
              </button>
              
              <div 
                ref={(el) => { faqRefs.current[0] = el; }}
                className="h-0 overflow-hidden px-6 opacity-0"
              >
                <p className="font-body font-bold text-sm md:text-base text-ink/80 pb-4 leading-relaxed">
                  Simple: it's the belly noise you make when you are starving for retro comfort food. Our mission is to convert that grumble into a happy, silent melt.
                </p>
              </div>
            </div>

            {/* FAQ 02 */}
            <div className="border-3 border-ink rounded-lg bg-cream shadow-[4px_4px_0px_var(--color-ink)] overflow-hidden wobbly">
              <button 
                onClick={() => toggleAccordion(1)}
                className="w-full py-4 px-6 font-poster text-base md:text-lg text-ink hover:text-ketchup transition-colors flex justify-between items-center text-left"
              >
                <span>ARE YOUR INGREDIENTS LOCALLY SOURCED IN BAHRAIN?</span>
                <ChevronDown className="faq-chevron-1 w-5 h-5 text-ink transition-transform duration-300" />
              </button>
              
              <div 
                ref={(el) => { faqRefs.current[1] = el; }}
                className="h-0 overflow-hidden px-6 opacity-0"
              >
                <p className="font-body font-bold text-sm md:text-base text-ink/80 pb-4 leading-relaxed">
                  Yes, 100%! We bake our wobbly brioche buns locally every morning and source our premium beef from local Bahraini butchers to guarantee fresh, crispy-edge quality.
                </p>
              </div>
            </div>

            {/* FAQ 03 */}
            <div className="border-3 border-ink rounded-lg bg-cream shadow-[4px_4px_0px_var(--color-ink)] overflow-hidden wobbly">
              <button 
                onClick={() => toggleAccordion(2)}
                className="w-full py-4 px-6 font-poster text-base md:text-lg text-ink hover:text-ketchup transition-colors flex justify-between items-center text-left"
              >
                <span>DO YOU SERVE GLUTEN-FREE BREADS?</span>
                <ChevronDown className="faq-chevron-2 w-5 h-5 text-ink transition-transform duration-300" />
              </button>
              
              <div 
                ref={(el) => { faqRefs.current[2] = el; }}
                className="h-0 overflow-hidden px-6 opacity-0"
              >
                <p className="font-body font-bold text-sm md:text-base text-ink/80 pb-4 leading-relaxed">
                  We offer lettuce wraps for any of our signature beef layers if you'd like to skip the toasted potato bun. Just mention it when ordering!
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================================
         SCENE 07: FOOTER — "The Final Melt"
         ========================================================================== */}
      <footer 
        id="footer" 
        className="relative w-full bg-ink text-cream py-16 overflow-hidden"
      >
        {/* Cheese drip melt transition running flush along the seam */}
        <div className="footer-cheese-melt absolute top-0 left-0 w-full h-[80px] origin-top select-none pointer-events-none z-20">
          <svg 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            className="w-full h-full fill-mustard filter drop-shadow-[0px_4px_0px_var(--color-ink)]"
          >
            <path d="M0,0 L1200,0 L1200,20 
                     C1180,20 1160,0 1120,0
                     C1070,0 1080,90 1040,90 C1000,90 1010,0 960,0
                     C910,0 920,50 880,50 C840,50 850,0 800,0
                     C750,0 760,100 720,100 C680,100 690,0 640,0
                     C590,0 600,70 560,70 C520,70 530,0 480,0
                     C430,0 440,110 400,110 C360,110 370,0 320,0
                     C270,0 280,60 240,60 C200,60 210,0 160,0
                     C110,0 120,90 80,90 C40,90 50,0 0,0 Z" 
            />
          </svg>
        </div>
        {/* Giant pointing mascot sticker breaking in from bottom right */}
        <div className="absolute bottom-[-15px] right-[-20px] w-48 md:w-56 select-none opacity-90 rotate-[-12deg] z-10 pointer-events-none">
          <img src={ASSETS.mascots.pointing} alt="Mascot pointing" className="w-full h-auto filter drop-shadow-[0px_0px_10px_rgba(251,246,233,0.15)]" />
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-[40fr_30fr_30fr] gap-12 relative z-10 text-left">
          
          {/* Logo & copyright */}
          <div className="flex flex-col items-start gap-4">
            <h2 className="font-poster text-4xl text-mustard rotate-[-2deg] select-none">
              Grumble
            </h2>
            <p className="font-body font-bold text-sm text-cream/70 max-w-sm leading-relaxed">
              Playful retro comfort food. Bahrain's favorite belly noises! Sourced locally, stacked wobbly, served fresh.
            </p>
            <p className="font-body text-xs text-cream/40 mt-4">
              &copy; 2026 Grumble. No corporate rights reserved. Build wobbly.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-start gap-4">
            <h4 className="font-poster text-lg text-cream/90 border-b border-cream/20 pb-2 w-full">NAVIGATE</h4>
            <div className="flex flex-col gap-2 font-body font-bold text-sm text-cream/70">
              <a href="#hero" className="hover:text-mustard transition-colors">Back to Top</a>
              <a href="#menu" className="hover:text-mustard transition-colors">Signature Items</a>
              <a href="#about" className="hover:text-mustard transition-colors">Our Story</a>
              <a href="#visit" className="hover:text-mustard transition-colors">Find the Location</a>
            </div>
          </div>

          {/* Contact & Socials */}
          <div className="flex flex-col items-start gap-4">
            <h4 className="font-poster text-lg text-cream/90 border-b border-cream/20 pb-2 w-full">STALK US</h4>
            
            <div className="flex flex-col gap-3 font-body font-bold text-sm text-cream/70">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-mustard transition-colors">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <a href="https://wa.me/97300000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-mustard transition-colors">
                <Phone className="w-4 h-4" /> WhatsApp Order (+973)
              </a>
              <a href="#reviews" className="flex items-center gap-2 hover:text-mustard transition-colors">
                <MessageSquare className="w-4 h-4" /> Leave a Review
              </a>
            </div>

            {/* Sticker attached inside footer */}
            <div className="mt-4 rotate-[6deg] wobbly select-none">
              <div className="bg-ketchup text-cream text-xs font-poster border border-cream/30 px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_rgba(251,246,233,0.15)] flex items-center gap-1.5">
                <Heart className="w-3 h-3 text-cream fill-cream" /> CRUNCHY EDGES
              </div>
            </div>
          </div>

        </div>

        {/* Closing marker quote line */}
        <div className="max-w-6xl mx-auto border-t border-cream/15 mt-16 pt-8 text-center select-none">
          <span className="font-marker text-lg text-cream/80 tracking-wide rotate-[-1deg] inline-block">
            made with grumbles, not complaints.
          </span>
        </div>

      </footer>

    </div>
  )
}

export default App
