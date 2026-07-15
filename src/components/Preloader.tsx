import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface PreloaderProps {
  assets: any
  heroBurgerRef: React.RefObject<HTMLDivElement | null>
  onComplete: () => void
}

export const Preloader: React.FC<PreloaderProps> = ({ assets, heroBurgerRef, onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const preloaderBurgerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Accessibility check: Skip preloader if prefers-reduced-motion is enabled
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      onComplete()
      return
    }

    // Locks body scroll while preloader is active
    document.body.style.overflow = 'hidden'
    document.body.style.pointerEvents = 'none'

    let ctx = gsap.context(() => {
      // -------------------------------------------------------------
      // PROGRESS-DRIVEN SMOOTH BURGER ASSEMBLY TIMELINE
      // Runs naturally at native 120fps with force3D GPU acceleration and async decoding
      // -------------------------------------------------------------
      let timelineFinished = false
      let assetsLoaded = false

      const checkAndComplete = () => {
        if (timelineFinished && assetsLoaded) {
          triggerLandingBounce()
        }
      }

      const timeline = gsap.timeline({
        onComplete: () => {
          timelineFinished = true
          checkAndComplete()
        }
      })

      // Assembly timeline — spaced out to be slower, heavier, and smoother
      timeline
        // Bottom Bun rises slowly
        .fromTo('.preloader-bunBottom', 
          { y: 350, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out', force3D: true }
        )
        // Lettuce pops up
        .fromTo('.preloader-lettuce', 
          { scale: 0.1, y: 120, opacity: 0 }, 
          { scale: 1, y: 0, opacity: 1, duration: 1.0, ease: 'back.out(1.2)', force3D: true }, 
          '-=0.65'
        )
        // Patty falls with heavy drop and screen shake
        .fromTo('.preloader-patty', 
          { y: -500, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 1.1, ease: 'bounce.out', force3D: true }, 
          '-=0.55'
        )
        .to('.preloader-wrapper', {
          keyframes: [
            { x: 0 },
            { x: -5 },
            { x: 3 },
            { x: -1 },
            { x: 0 }
          ],
          duration: 0.22,
          ease: 'power1.inOut'
        }, '-=0.65')
        // Cheese melts in
        .fromTo('.preloader-cheese', 
          { scale: 0.2, y: -300, opacity: 0 }, 
          { scale: 1, y: 0, opacity: 1, duration: 1.0, ease: 'power2.out', force3D: true }, 
          '-=0.6'
        )
        // Tomato spins in
        .fromTo('.preloader-tomato', 
          { scale: 0.1, y: -250, rotation: -180, opacity: 0 }, 
          { scale: 1, y: 0, rotation: 0, opacity: 1, duration: 1.1, ease: 'back.out(1.1)', force3D: true }, 
          '-=0.6'
        )
        // Onion rings bounce in
        .fromTo('.preloader-onion', 
          { scale: 0.1, y: -200, rotation: 90, opacity: 0 }, 
          { scale: 1, y: 0, rotation: 0, opacity: 1, duration: 1.0, ease: 'bounce.out', force3D: true }, 
          '-=0.6'
        )
        // Top Bun drops with spring squish
        .fromTo('.preloader-bunTop', 
          { y: -600, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(1.15)', force3D: true }, 
          '-=0.6'
        )
        .to(preloaderBurgerRef.current, {
          scaleY: 0.84,
          transformOrigin: 'bottom center',
          duration: 0.08,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut'
        }, '-=0.75')
        // Wobbly elastic "bubble up" scale swelling effect
        .to(preloaderBurgerRef.current, {
          scale: 1.28,
          duration: 1.1,
          ease: 'elastic.out(1.1, 0.35)',
          force3D: true
        }, '+=0.1')
        // Settle scale back to normal
        .to(preloaderBurgerRef.current, {
          scale: 1.0,
          duration: 0.6,
          ease: 'power2.out',
          force3D: true
        })

      // Centralized asset loader
      const imageUrls = [
        assets.ingredients.bunTop,
        assets.ingredients.tomato,
        assets.ingredients.onion,
        assets.ingredients.cheese,
        assets.ingredients.patty,
        assets.ingredients.lettuce,
        assets.ingredients.bunBottom
      ].filter(Boolean)

      let loadedImages = 0
      const totalImages = imageUrls.length

      imageUrls.forEach(url => {
        const img = new Image()
        img.onload = img.onerror = () => {
          loadedImages++
          if (loadedImages === totalImages) {
            assetsLoaded = true
            checkAndComplete()
          }
        }
        img.src = url
      })

      if (totalImages === 0) {
        assetsLoaded = true
      }

      // Idle breathing loop for finished burger
      const startIdleBreathing = () => {
        gsap.to(preloaderBurgerRef.current, {
          y: -12,
          scale: 1.02,
          duration: 2.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        })

        // Float steam particles upward
        gsap.to('.preloader-steam-path', {
          y: -35,
          opacity: 0,
          stagger: 0.5,
          duration: 2.5,
          repeat: -1,
          ease: 'power1.out'
        })
      }

      // Finish landing squash and bounce frame trigger
      const triggerLandingBounce = () => {
        startIdleBreathing()
        // Run FLIP transition immediately
        runFlipTransition()
      }

      const runFlipTransition = () => {
        if (!heroBurgerRef.current) {
          gsap.delayedCall(0.1, runFlipTransition)
          return
        }

        // Animate the preloader burger flying up out of the screen
        if (preloaderBurgerRef.current) {
          gsap.to(preloaderBurgerRef.current, {
            y: -1000,
            scale: 0.85,
            rotation: -8,
            duration: 0.95,
            ease: 'power3.in',
            force3D: true
          })
        }



        gsap.to('.preloader-paper-sheet', {
          yPercent: -100,
          rotation: -6,
          transformOrigin: 'top left',
          duration: 0.85,
          ease: 'power3.inOut',
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)'
        })

        gsap.delayedCall(0.95, () => {
          sessionStorage.setItem('preloaded', 'true')
          document.body.style.overflow = 'auto'
          document.body.style.pointerEvents = 'auto'
          onComplete()
        })
      }

      // Cleanup context
      return () => {
        timeline.kill()
      }
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="preloader-container fixed inset-0 z-[9999] w-screen h-screen overflow-hidden flex flex-col justify-center items-center pointer-events-auto"
    >
      {/* Background paper texture sheet */}
      <div 
        className="preloader-paper-sheet absolute inset-0 w-full h-full bg-[#F7F3EC] select-none z-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
        style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
      >
        {/* Core Content wrapper — ONLY the burger! */}
        <div className="preloader-wrapper w-full h-full flex flex-col justify-center items-center relative z-20">
          
          {/* Centered Exploded Burger landing arena */}
          <div className="relative w-full h-[400px] flex items-center justify-center select-none">
            
            {/* Ambient Steam rising paths */}
            <div className="absolute top-[-50px] flex gap-2">
              <span className="preloader-steam-path font-marker text-sm text-ink/20 opacity-0 rotate-[-12deg]">~</span>
              <span className="preloader-steam-path font-marker text-sm text-ink/20 opacity-0 rotate-[8deg]">~~</span>
              <span className="preloader-steam-path font-marker text-sm text-ink/20 opacity-0 rotate-[-5deg]">~</span>
            </div>

            {/* Assemble layers container — HUGE size! */}
            <div ref={preloaderBurgerRef} className="relative w-64 md:w-80 h-[340px] flex items-center justify-center">
              
              <div data-flip-id="bunTop" className="preloader-bunTop absolute top-0 w-[108%] left-[-4%] z-20">
                <img src={assets.ingredients.bunTop} alt="" className="w-full h-auto object-contain" decoding="async" loading="eager" />
              </div>
              <div data-flip-id="tomato" className="preloader-tomato absolute top-[45px] w-[95%] z-18">
                <img src={assets.ingredients.tomato} alt="" className="w-full h-auto object-contain" decoding="async" loading="eager" />
              </div>
              <div data-flip-id="onion" className="preloader-onion absolute top-[75px] w-[90%] z-16">
                <img src={assets.ingredients.onion} alt="" className="w-full h-auto object-contain" decoding="async" loading="eager" />
              </div>
              <div data-flip-id="cheese" className="preloader-cheese absolute top-[85px] w-[92%] z-14">
                <img src={assets.ingredients.cheese} alt="" className="w-full h-auto object-contain" decoding="async" loading="eager" />
              </div>
              <div data-flip-id="patty" className="preloader-patty absolute top-[105px] w-[98%] z-12">
                <img src={assets.ingredients.patty} alt="" className="w-full h-auto object-contain" decoding="async" loading="eager" />
              </div>
              <div data-flip-id="lettuce" className="preloader-lettuce absolute top-[145px] w-[95%] z-10">
                <img src={assets.ingredients.lettuce} alt="" className="w-full h-auto object-contain" decoding="async" loading="eager" />
              </div>
              <div data-flip-id="bunBottom" className="preloader-bunBottom absolute bottom-0 w-full z-8">
                <img src={assets.ingredients.bunBottom} alt="" className="w-full h-auto object-contain" decoding="async" loading="eager" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
