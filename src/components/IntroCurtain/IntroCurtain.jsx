import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import studioDesktopImg from "../../assets/images/intro-studio-desktop.webp";
import studioMobileImg from "../../assets/images/intro-studio-mobile.webp";
import "./IntroCurtain.css";

const INTRO_SESSION_KEY = "gs_portfolio_intro_seen";

// Total runtime: ~6.5 seconds with clean two-stage exit (zero ghosting or fixed-nav snap).
export const INTRO_TIMING = {
  lightInDuration: 1.75,
  dollyDuration: 5.5,
  topBarAt: 0.6,
  eyebrowAt: 1.25,
  firstLineAt: 1.8,
  secondLineAt: 2.05,
  ruleAt: 2.75,
  bottomBarAt: 3.15,
  typeExitAt: 4.75,
  dimToNavyAt: 4.95,
  preMountRaysAt: 5.2,
  revealAt: 5.55,
  revealDuration: 0.95,
};

function canUseSessionStorage() {
  try {
    return typeof window !== "undefined" && Boolean(window.sessionStorage);
  } catch {
    return false;
  }
}

function markIntroSeen() {
  if (!canUseSessionStorage()) return;
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
  } catch {
    // Ignore storage restrictions in private browsing
  }
}

export default function IntroCurtain({ onRevealStart, onComplete, videoSrc = null }) {
  const [active, setActive] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);

  const rootRef = useRef(null);
  const parallaxRef = useRef(null);
  const cameraRef = useRef(null);
  const exposureRef = useRef(null);
  const topBarRef = useRef(null);
  const bottomBarRef = useRef(null);
  const eyebrowRef = useRef(null);
  const lineOneRef = useRef(null);
  const lineTwoRef = useRef(null);
  const ruleRef = useRef(null);
  const timelineRef = useRef(null);
  const skippingRef = useRef(false);

  const finishIntro = useCallback(() => {
    document.documentElement.classList.remove("intro-pending");
    gsap.set([".site-content-layer", ".site-bg-rays"], { clearProps: "opacity,visibility" });
    setActive(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    if (canUseSessionStorage()) {
      try {
        seen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      } catch {
        seen = false;
      }
    }

    if (reduced || seen) {
      finishIntro();
      return undefined;
    }

    setActive(true);
    return undefined;
  }, [finishIntro]);

  useEffect(() => {
    if (!active) return undefined;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const tl = gsap.timeline();
    timelineRef.current = tl;

    let quickX = null;
    let quickY = null;
    if (!isMobile && parallaxRef.current) {
      quickX = gsap.quickTo(parallaxRef.current, "x", { duration: 1.1, ease: "power2.out" });
      quickY = gsap.quickTo(parallaxRef.current, "y", { duration: 1.1, ease: "power2.out" });
    }

    const onPointerMove = (event) => {
      if (!quickX || !quickY) return;
      quickX((event.clientX / Math.max(1, window.innerWidth) - 0.5) * -14);
      quickY((event.clientY / Math.max(1, window.innerHeight) - 0.5) * -8);
    };
    if (!isMobile) window.addEventListener("pointermove", onPointerMove, { passive: true });

    // 1. Studio lighting reveal & slow GPU dolly push
    tl.fromTo(
      exposureRef.current,
      { opacity: 1 },
      { opacity: 0, duration: INTRO_TIMING.lightInDuration, ease: "power2.out" },
      0.08,
    )
      .fromTo(
        cameraRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.3, ease: "power2.out" },
        0.05,
      )
      .fromTo(
        cameraRef.current,
        { scale: isMobile ? 1.07 : 1.1, xPercent: isMobile ? 0 : 1.2, force3D: true },
        {
          scale: 1.01,
          xPercent: 0,
          force3D: true,
          duration: INTRO_TIMING.dollyDuration,
          ease: "power1.out",
        },
        0,
      )
      .fromTo(
        topBarRef.current,
        { opacity: 0, y: -10, force3D: true },
        { opacity: 1, y: 0, force3D: true, duration: 0.75, ease: "power3.out" },
        INTRO_TIMING.topBarAt,
      );

    // 2. Left-Aligned Editorial Lockup
    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, x: -12, force3D: true },
      { opacity: 1, x: 0, force3D: true, duration: 0.8, ease: "power3.out" },
      INTRO_TIMING.eyebrowAt,
    )
      .fromTo(
        lineOneRef.current,
        { opacity: 0, yPercent: 105, force3D: true },
        { opacity: 1, yPercent: 0, force3D: true, duration: 1.0, ease: "power3.out" },
        INTRO_TIMING.firstLineAt,
      )
      .fromTo(
        lineTwoRef.current,
        { opacity: 0, yPercent: 105, force3D: true },
        { opacity: 1, yPercent: 0, force3D: true, duration: 1.0, ease: "power3.out" },
        INTRO_TIMING.secondLineAt,
      )
      .fromTo(
        ruleRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.8, ease: "power2.out" },
        INTRO_TIMING.ruleAt,
      )
      .fromTo(
        bottomBarRef.current,
        { opacity: 0, y: 12, force3D: true },
        { opacity: 1, y: 0, force3D: true, duration: 0.8, ease: "power3.out" },
        INTRO_TIMING.bottomBarAt,
      );

    // 3. Stage 1 of Exit: Retire intro text & studio scene cleanly to solid #0A111D
    //    so intro text never double-exposes over the portfolio Hero headings.
    tl.to(
      [eyebrowRef.current, lineOneRef.current, lineTwoRef.current, ruleRef.current],
      { opacity: 0, y: -14, force3D: true, duration: 0.45, ease: "power2.in" },
      INTRO_TIMING.typeExitAt,
    )
      .to(
        [topBarRef.current, bottomBarRef.current],
        { opacity: 0, duration: 0.4, ease: "power2.in" },
        INTRO_TIMING.typeExitAt + 0.04,
      )
      .set(exposureRef.current, { backgroundColor: "#0A111D" }, INTRO_TIMING.dimToNavyAt)
      .to(
        exposureRef.current,
        { opacity: 1, duration: 0.55, ease: "power2.inOut" },
        INTRO_TIMING.dimToNavyAt,
      )
      // Mount SideRays quietly while still behind the opaque #0A111D curtain
      .add(() => {
        onRevealStart?.();
      }, INTRO_TIMING.preMountRaysAt);

    // 4. Stage 2 of Exit: Pure opacity dissolve (no transform on .site-content-layer, keeping fixed Navbar rock-solid)
    tl.add(() => {
      markIntroSeen();
      gsap.set([".site-content-layer", ".site-bg-rays"], { opacity: 0, visibility: "visible" });
      document.documentElement.classList.remove("intro-pending");
      gsap.to(".site-bg-rays", {
        opacity: 1,
        duration: INTRO_TIMING.revealDuration,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(".site-content-layer", {
        opacity: 1,
        duration: INTRO_TIMING.revealDuration * 0.9,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "opacity,visibility",
      });
    }, INTRO_TIMING.revealAt).to(
      rootRef.current,
      {
        opacity: 0,
        duration: INTRO_TIMING.revealDuration,
        ease: "power2.out",
        onComplete: finishIntro,
      },
      INTRO_TIMING.revealAt,
    );

    return () => {
      tl.kill();
      if (!isMobile) window.removeEventListener("pointermove", onPointerMove);
    };
  }, [active, finishIntro, onRevealStart]);

  const handleSkip = () => {
    if (skippingRef.current) return;
    skippingRef.current = true;
    markIntroSeen();
    onRevealStart?.();
    timelineRef.current?.kill();

    const exitTl = gsap.timeline({ onComplete: finishIntro });
    exitTl
      .to(
        [topBarRef.current, bottomBarRef.current, eyebrowRef.current, lineOneRef.current, lineTwoRef.current, ruleRef.current],
        { opacity: 0, duration: 0.2, ease: "power2.in" },
        0,
      )
      .set(exposureRef.current, { backgroundColor: "#0A111D" }, 0)
      .to(exposureRef.current, { opacity: 1, duration: 0.25, ease: "power2.inOut" }, 0)
      .add(() => {
        gsap.set([".site-content-layer", ".site-bg-rays"], { opacity: 0, visibility: "visible" });
        document.documentElement.classList.remove("intro-pending");
        gsap.to([".site-bg-rays", ".site-content-layer"], {
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "opacity,visibility",
        });
      }, 0.22)
      .to(rootRef.current, { opacity: 0, duration: 0.45, ease: "power2.out" }, 0.22);
  };

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className={`brand-intro ${mediaFailed ? "brand-intro--fallback" : ""}`}
      role="presentation"
    >
      {/* Parallax + Dolly Studio Background */}
      <div ref={parallaxRef} className="brand-intro__parallax" aria-hidden="true">
        <div ref={cameraRef} className="brand-intro__camera">
          {!mediaFailed && (
            videoSrc ? (
              <video
                className="brand-intro__media"
                src={videoSrc}
                poster={studioDesktopImg}
                autoPlay
                muted
                playsInline
                preload="auto"
                onError={() => setMediaFailed(true)}
              />
            ) : (
              <picture className="brand-intro__picture">
                <source media="(max-width: 767px)" srcSet={studioMobileImg} />
                <img
                  className="brand-intro__media"
                  src={studioDesktopImg}
                  alt=""
                  width="1600"
                  height="900"
                  decoding="sync"
                  fetchPriority="high"
                  onError={() => setMediaFailed(true)}
                />
              </picture>
            )
          )}
        </div>
      </div>

      {/* Studio Lighting Vignette, Exposure Veil & Grain */}
      <div className="brand-intro__scrim" aria-hidden="true" />
      <div ref={exposureRef} className="brand-intro__exposure" aria-hidden="true" />
      <div className="brand-intro__grain" aria-hidden="true" />

      {/* Top Editorial Chrome */}
      <header ref={topBarRef} className="brand-intro__topbar">
        <span className="brand-intro__monogram">GS.</span>
        <span className="brand-intro__index">PORTFOLIO / 001</span>
        <button
          type="button"
          className="brand-intro__skip"
          onClick={handleSkip}
          aria-label="Skip intro animation and enter portfolio"
        >
          <span>Skip Intro</span>
          <span className="brand-intro__skip-line" aria-hidden="true" />
        </button>
      </header>

      {/* Left-Aligned Poster Typography */}
      <div className="brand-intro__content">
        <p ref={eyebrowRef} className="brand-intro__eyebrow">
          Computer Science Engineering
        </p>

        <h2 className="brand-intro__name" aria-label="Granth Senjaliya">
          <span className="brand-intro__line-mask">
            <span ref={lineOneRef} className="brand-intro__line">
              Granth
            </span>
          </span>
          <span className="brand-intro__line-mask">
            <span ref={lineTwoRef} className="brand-intro__line">
              Senjaliya
            </span>
          </span>
        </h2>

        <div ref={ruleRef} className="brand-intro__rule" aria-hidden="true" />
      </div>

      {/* Bottom Editorial Bar */}
      <footer ref={bottomBarRef} className="brand-intro__bottombar">
        <span className="brand-intro__meta">Gujarat / India</span>
        <span className="brand-intro__tagline">Building Ideas Into Reality</span>
        <button
          type="button"
          className="brand-intro__enter"
          onClick={handleSkip}
          aria-label="Enter portfolio now"
        >
          <span>Enter</span>
          <span aria-hidden="true">↘</span>
        </button>
      </footer>
    </div>
  );
}
