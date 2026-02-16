function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <p className="hero__greeting">Hi, my name is</p>
        <h1 className="hero__name">Brennen Hodge</h1>
        <h2 className="hero__tagline">I build things for the web.</h2>
        <p className="hero__description">
          I'm a software developer passionate about creating elegant,
          user-friendly applications and solving complex problems with clean code.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary" onClick={(e) => {
            e.preventDefault()
            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            View My Work
          </a>
          <a href="#contact" className="btn btn--outline" onClick={(e) => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            Get In Touch
          </a>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__shape"></div>
      </div>
    </section>
  )
}

export default Hero
