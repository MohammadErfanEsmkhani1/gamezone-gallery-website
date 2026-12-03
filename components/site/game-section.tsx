// TODO: Replace with the real Legend of Ario download URL.
const DOWNLOAD_URL = 'YOUR_DOWNLOAD_LINK_HERE'

export function GameSection() {
  return (
    <section className="game-section" id="game" aria-labelledby="game-title">
      <div className="game-content container">
        <div className="game-text">
          <span className="section-label">Our Game</span>
          <h2 className="section-title" id="game-title">
            Here all of your dreams become reality
          </h2>
          <p className="game-name">
            Step into <strong>Legend of Ario</strong>
          </p>

          <a
            className="game-card download-button"
            href={DOWNLOAD_URL}
            download
            aria-label="Download Legend of Ario"
          >
            <span className="download-button__icon" aria-hidden="true" />
            Download Legend of Ario
          </a>
        </div>

        <div className="game-character" aria-hidden="true">
          {/* TODO: Insert the Legend of Ario character artwork here, e.g. <img src="/images/character.png" alt="" /> */}
        </div>
      </div>

      <div className="game-wave" aria-hidden="true">
        {/* TODO: Insert the decorative wave artwork here, e.g. <img src="/images/wave.png" alt="" /> */}
      </div>
    </section>
  )
}
