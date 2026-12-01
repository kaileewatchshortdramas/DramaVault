
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const dramas = [
  {
    id: 1,
    title: "The 11:11 Message",
    genre: "Mystery",
    episodes: 8,
    year: 2026,
    description:
      "At exactly 11:11, a mysterious message appears on Lin Xiaoyu's phone. Its warning seems impossible to explain—but ignoring it may change everything.",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
    featured: true,
    episodeNames: ["The Message", "A Familiar Name", "The Missing Photograph", "Someone Is Watching"]
  },
  {
    id: 2,
    title: "The Secret Lucky Star",
    genre: "Fantasy",
    episodes: 7,
    year: 2026,
    description:
      "A little girl with an extraordinary secret discovers that her unusual gift could change the lives of everyone around her.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
    episodeNames: ["Little Lucky Star", "A Hidden Gift", "The Secret", "The Truth"]
  },
  {
    id: 3,
    title: "The Truth Bands",
    genre: "Family",
    episodes: 8,
    year: 2026,
    description:
      "Two sisters receive special bracelets that reveal whether someone is telling the truth. But what happens when the bracelets can no longer be trusted?",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900",
    episodeNames: ["The New Bracelets", "A Strange Result", "The Secret Plan", "The Truth"]
  },
  {
    id: 4,
    title: "Shy Girl, Famous Guy",
    genre: "School",
    episodes: 10,
    year: 2026,
    description:
      "A quiet student finds herself unexpectedly connected to one of the most famous students at school.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    episodeNames: ["An Unexpected Meeting", "The Rumor", "A New Friendship"]
  },
  {
    id: 5,
    title: "Ferianda Howard",
    genre: "Mystery",
    episodes: 8,
    year: 2026,
    description:
      "A mysterious childhood secret connects a young girl to a royal past that someone desperately wants to keep hidden.",
    image:
      "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=900",
    episodeNames: ["A New Beginning", "The Hidden Past", "The Howard Secret"]
  },
  {
    id: 6,
    title: "After the Last Bell",
    genre: "School",
    episodes: 6,
    year: 2026,
    description:
      "When the school day ends, a group of students discovers that their biggest challenges are only beginning.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
    episodeNames: ["After School", "The Unexpected Note", "A New Discovery"]
  }
];

const genres = ["All", "Mystery", "Fantasy", "Family", "School"];

function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [selectedDrama, setSelectedDrama] = useState(null);
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dramavault-watchlist")) || [];
    } catch {
      return [];
    }
  });
  const [modal, setModal] = useState("");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    localStorage.setItem("dramavault-watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const filteredDramas = dramas.filter((drama) => {
    const matchesSearch = drama.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genre === "All" || drama.genre === genre;
    return matchesSearch && matchesGenre;
  });

  const featuredDrama = dramas.find((drama) => drama.featured);

  function toggleWatchlist(id) {
    setWatchlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function openDrama(drama) {
    setSelectedDrama(drama);
    setSelectedEpisode(1);
    setPlaying(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeDrama() {
    setSelectedDrama(null);
    setPlaying(false);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={closeDrama}>
          <span className="brand-mark">DV</span>
          <span className="brand-name">Drama<span>Vault</span></span>
        </a>

        <nav className="main-nav">
          <a href="#home" onClick={closeDrama}>Home</a>
          <a href="#explore" onClick={closeDrama}>Explore</a>
          <a href="#watchlist" onClick={closeDrama}>My Watchlist</a>
        </nav>

        <div className="header-actions">
          <button className="icon-button" aria-label="Search" onClick={() => {
            document.getElementById("drama-search")?.focus();
            document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
          }}>⌕</button>
          <button className="sign-in-button" onClick={() => setModal("signin")}>
            Sign In
          </button>
        </div>
      </header>

      <main>
        {selectedDrama ? (
          <section className="detail-page">
            <button className="back-button" onClick={closeDrama}>← Back to DramaVault</button>

            <div className="detail-hero">
              <img src={selectedDrama.image} alt="" className="detail-backdrop" />
              <div className="detail-overlay" />
              <div className="detail-content">
                <span className="eyebrow">DRAMAVAULT ORIGINALS</span>
                <h1>{selectedDrama.title}</h1>
                <div className="detail-meta">
                  <span>{selectedDrama.year}</span>
                  <span>{selectedDrama.genre}</span>
                  <span>{selectedDrama.episodes} Episodes</span>
                </div>
                <p>{selectedDrama.description}</p>
                <div className="detail-buttons">
                  <button className="primary-button" onClick={() => setPlaying(true)}>
                    ▶ Play Episode {selectedEpisode}
                  </button>
                  <button className="secondary-button" onClick={() => toggleWatchlist(selectedDrama.id)}>
                    {watchlist.includes(selectedDrama.id) ? "✓ In My List" : "+ My List"}
                  </button>
                </div>
              </div>
            </div>

            <section className="episode-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">START WATCHING</span>
                  <h2>Episodes</h2>
                </div>
                <span className="muted-text">{selectedDrama.episodes} episodes</span>
              </div>

              <div className="episode-list">
                {Array.from({ length: selectedDrama.episodes }, (_, index) => {
                  const episode = index + 1;
                  const name = selectedDrama.episodeNames[index] || `Episode ${episode}`;
                  return (
                    <button
                      className={`episode-card ${selectedEpisode === episode ? "active" : ""}`}
                      key={episode}
                      onClick={() => {
                        setSelectedEpisode(episode);
                        setPlaying(true);
                      }}
                    >
                      <span className="episode-number">{String(episode).padStart(2, "0")}</span>
                      <span className="episode-info">
                        <strong>Episode {episode}</strong>
                        <small>{name}</small>
                      </span>
                      <span className="episode-play">▶</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {playing && (
              <div className="player-placeholder">
                <div className="player-symbol">▶</div>
                <h3>Playback Preview</h3>
                <p>
                  Episode {selectedEpisode} is selected. Real video playback will
                  be connected when DramaVault's video hosting is configured.
                </p>
                <button className="secondary-button" onClick={() => setPlaying(false)}>
                  Close Preview
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            <section className="hero-section" id="home">
              <div className="hero-background">
                <img src={featuredDrama.image} alt="" />
                <div className="hero-shade" />
              </div>

              <div className="hero-content">
                <div className="hero-label">
                  <span className="sparkle">✦</span> DRAMAVAULT FEATURED
                </div>
                <h1>Every story<br /><span>has a place.</span></h1>
                <p className="hero-subtitle">
                  Discover unforgettable short dramas, mysterious stories,
                  and cinematic worlds.
                </p>
                <div className="hero-feature-title">{featuredDrama.title}</div>
                <div className="hero-actions">
                  <button className="primary-button" onClick={() => openDrama(featuredDrama)}>
                    ▶ Explore Drama
                  </button>
                  <button className="secondary-button" onClick={() => toggleWatchlist(featuredDrama.id)}>
                    {watchlist.includes(featuredDrama.id) ? "✓ Added to List" : "+ My Watchlist"}
                  </button>
                </div>
              </div>
              <div className="hero-decoration">DV</div>
            </section>

            <section className="welcome-strip">
              <div>
                <span className="eyebrow">YOUR NEXT STORY STARTS HERE</span>
                <h2>Welcome to DramaVault</h2>
              </div>
              <p>A home for stories worth watching.</p>
            </section>

            <section className="library-section" id="explore">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">FIND YOUR NEXT FAVORITE</span>
                  <h2>Explore Dramas</h2>
                </div>
                <span className="muted-text">{filteredDramas.length} titles</span>
              </div>

              <div className="library-controls">
                <div className="search-box">
                  <span>⌕</span>
                  <input
                    id="drama-search"
                    type="search"
                    placeholder="Search dramas..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <div className="genre-filters">
                  {genres.map((item) => (
                    <button
                      key={item}
                      className={genre === item ? "genre-chip selected" : "genre-chip"}
                      onClick={() => setGenre(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {filteredDramas.length > 0 ? (
                <div className="drama-grid">
                  {filteredDramas.map((drama) => (
                    <article className="drama-card" key={drama.id}>
                      <button className="poster-button" onClick={() => openDrama(drama)}>
                        <img src={drama.image} alt={`${drama.title} poster`} />
                        <span className="poster-overlay">
                          <span className="poster-play">▶</span>
                        </span>
                        {drama.featured && <span className="poster-tag">FEATURED</span>}
                      </button>
                      <div className="drama-card-info">
                        <div>
                          <h3>{drama.title}</h3>
                          <p>{drama.genre} <span>•</span> {drama.episodes} Episodes</p>
                        </div>
                        <button
                          className="add-button"
                          aria-label="Add to watchlist"
                          onClick={() => toggleWatchlist(drama.id)}
                        >
                          {watchlist.includes(drama.id) ? "✓" : "+"}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span>✦</span>
                  <h3>No dramas found</h3>
                  <p>Try another title or choose a different genre.</p>
                  <button className="secondary-button" onClick={() => {
                    setSearch("");
                    setGenre("All");
                  }}>Clear Filters</button>
                </div>
              )}
            </section>

            <section className="watchlist-section" id="watchlist">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">SAVED FOR LATER</span>
                  <h2>My Watchlist</h2>
                </div>
              </div>

              {watchlist.length ? (
                <div className="drama-grid">
                  {dramas.filter((drama) => watchlist.includes(drama.id)).map((drama) => (
                    <article className="drama-card" key={drama.id}>
                      <button className="poster-button" onClick={() => openDrama(drama)}>
                        <img src={drama.image} alt={`${drama.title} poster`} />
                        <span className="poster-overlay"><span className="poster-play">▶</span></span>
                      </button>
                      <div className="drama-card-info">
                        <div>
                          <h3>{drama.title}</h3>
                          <p>{drama.genre} <span>•</span> {drama.episodes} Episodes</p>
                        </div>
                        <button className="add-button" onClick={() => toggleWatchlist(drama.id)}>✓</button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-state compact">
                  <span>♡</span>
                  <h3>Your watchlist is waiting</h3>
                  <p>Add dramas you want to watch later.</p>
                </div>
              )}
            </section>

            <section className="creator-banner">
              <div>
                <span className="eyebrow">HAVE A STORY TO TELL?</span>
                <h2>Bring your story to DramaVault.</h2>
                <p>Explore opportunities to become a DramaVault creator.</p>
              </div>
              <button className="primary-button" onClick={() => setModal("creator")}>
                Creator Portal →
              </button>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home" onClick={closeDrama}>
          <span className="brand-mark">DV</span>
          <span className="brand-name">Drama<span>Vault</span></span>
        </a>
        <p>Every story has a place.</p>
        <span className="footer-copy">© 2026 DramaVault. All rights reserved.</span>
      </footer>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal("")}>×</button>
            <div className="modal-logo">DV</div>
            {modal === "signin" ? (
              <>
                <span className="eyebrow">WELCOME BACK</span>
                <h2>Sign in to DramaVault</h2>
                <p>Account sign-in is a preview. Secure account services will be added when the backend is connected.</p>
                <button className="primary-button full-button" onClick={() => setModal("")}>Got it</button>
              </>
            ) : (
              <>
                <span className="eyebrow">DRAMAVAULT CREATORS</span>
                <h2>Creator Portal</h2>
                <p>Creator applications and submissions will be available after the secure approval system is built.</p>
                <button className="primary-button full-button" onClick={() => setModal("")}>Sounds good</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
