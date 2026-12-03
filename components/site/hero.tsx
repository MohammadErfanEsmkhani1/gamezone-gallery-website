export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__background" aria-hidden="true">
        {/* TODO: Insert the AC Studio hero background image here, e.g. <img src="/images/hero-bg.jpg" alt="" /> */}
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="sr-only" id="hero-title">
          AC Studio
        </h1>
        <div className="hero__logo">
          {/* TODO: Insert the AC Studio logo here, e.g. <img src="/images/logo.png" alt="AC Studio" /> */}
        </div>
        <p className="hero__tagline">Independent Game Studio</p>
      </div>

      <a className="scroll-indicator" href="#game" aria-label="Scroll to Our Game">
        <span className="scroll-indicator__mouse" aria-hidden="true" />
        <span aria-hidden="true">Scroll</span>
      </a>
    </section>
  )
}
