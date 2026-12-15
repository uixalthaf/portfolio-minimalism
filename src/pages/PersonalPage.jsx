import { useState } from "react";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { favoriteMedia, personalInterests } from "../data/portfolio.js";

function positionTooltip(item, x, y) {
  const width = Math.min(220, window.innerWidth - 16);
  const height = 70;
  const left = Math.max(8, Math.min(x + 12, window.innerWidth - width - 8));
  const top = y + height + 20 < window.innerHeight ? y + 20 : Math.max(8, y - height - 20);
  return { itemTitle: item.title, description: item.description, left, top };
}

export default function PersonalPage({ theme, onToggleTheme }) {
  const [mediaTooltip, setMediaTooltip] = useState(null);

  return (
    <div className="page page-load personal-page">
      <header className="personal-page-header">
        <a className="brand" href={import.meta.env.BASE_URL}>althaf.dev</a>
        <div className="personal-header-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a className="back-link" href={import.meta.env.BASE_URL}>← Portfolio</a>
        </div>
      </header>
      <main>
        <section className="personal-intro reveal reveal-1">
          {/* <div className="label">A LITTLE ABOUT ME</div> */}
          <h1>This is me outside of the <span>browser</span></h1>
          <p>Music, painting, a few favorite films, and time at the gym.</p>
        </section>

        <section className="personal-page-section section-reveal">
          <div className="personal-grid">
            {personalInterests.map(({ title, image, alt }) => (
              <article className="personal-interest" key={title}>
                <img className="interest-image" src={image} alt={alt} loading="lazy" />
              </article>
            ))}
          </div>
        </section>

        <section className="personal-page-section section-reveal off-clock-section">
          <div className="off-clock-intro">
            {/* <div className="personal-kicker">OFF THE CLOCK</div> */}
            <h2>Things I keep coming back to</h2>
            <p>Books, films, and stories I enjoy getting lost in.</p>
          </div>
          <div className="media-list">
            {favoriteMedia.map((item) => (
              <a
                className="media-row"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                key={item.title}
                aria-label={`${item.title}. ${item.description}`}
                aria-describedby={mediaTooltip?.itemTitle === item.title ? "media-description-tooltip" : undefined}
                onMouseEnter={(event) => setMediaTooltip(positionTooltip(item, event.clientX, event.clientY))}
                onMouseMove={(event) => setMediaTooltip(positionTooltip(item, event.clientX, event.clientY))}
                onMouseLeave={() => setMediaTooltip(null)}
                onFocus={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  setMediaTooltip(positionTooltip(item, rect.left + rect.width / 2, rect.top + rect.height / 2));
                }}
                onBlur={() => setMediaTooltip(null)}
              >
                <img className="media-thumb" src={item.image} alt={item.alt} loading="lazy" />
                <span className="media-meta"><span className="media-kind">{item.detail}</span><span className="media-title">{item.title}</span></span>
              </a>
            ))}
          </div>
        </section>
      </main>
      {mediaTooltip && (
        <div id="media-description-tooltip" className="cursor-media-tooltip" role="tooltip" style={{ left: `${mediaTooltip.left}px`, top: `${mediaTooltip.top}px` }}>
          {mediaTooltip.description}
        </div>
      )}
      <footer><span>© 2026 Althaf Shaik</span><span>A little more than work</span></footer>
    </div>
  );
}
