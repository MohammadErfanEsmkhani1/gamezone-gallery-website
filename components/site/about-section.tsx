export function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <header className="about-header">
          <span className="section-label">About Us</span>
          <h2 className="section-title" id="about-title">
            A two-person team but strong
          </h2>
        </header>

        <div className="team-grid">
          <article className="team-member">
            <div className="member-head">
              <div className="portrait-wrap">
                {/* TODO: Insert the developer's portrait, e.g. <img src="/images/shayan.jpg" alt="Shayan, developer at AC Studio" /> */}
              </div>
              <h3 className="member-role">Developer</h3>
            </div>
            <div className="bio">
              <p>Hello! My name is Shayan, and I am a developer.</p>
              <p>I currently use GDScript for coding, and for future projects, I plan to use Java</p>
              {/* TODO: The provided developer biography was cut off here. Paste the remaining text exactly as written. */}
            </div>
          </article>

          <article className="team-member">
            <div className="member-head">
              <div className="portrait-wrap">
                {/* TODO: Insert the graphic artist's portrait, e.g. <img src="/images/artist.jpg" alt="Graphic artist at AC Studio" /> */}
              </div>
              <h3 className="member-role">Graphic artist</h3>
            </div>
            <div className="bio">
              {/* TODO: Paste the graphic artist's biography here exactly as written, one <p> per paragraph. */}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
