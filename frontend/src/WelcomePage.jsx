
import React, { useState } from "react";
import "./WelcomePage.css";

const triangles = [
  [50, 5], [25, 12], [75, 12],
  [12, 28], [35, 30], [65, 30], [88, 28],
  [5, 50], [25, 50], [75, 50], [95, 50],
  [12, 72], [35, 70], [65, 70], [88, 72],
  [25, 88], [50, 95], [75, 88],
  [38, 18], [62, 18], [18, 40], [82, 40],
  [18, 60], [82, 60], [38, 82], [62, 82]
];

function TriangleBackground() {
  return (
    <svg
      className="sx-triangles"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      {triangles.map(([x, y], index) => (
        <polygon
          key={index}
          points={`${x},${y - 3.5} ${x - 3.5},${y + 3.5} ${x + 3.5},${y + 3.5}`}
          className={index % 3 === 0 ? "sx-triangle bright" : "sx-triangle"}
        />
      ))}
    </svg>
  );
}

export default function WelcomePage({ onStart }) {
  const [prompt, setPrompt] = useState("");

  const handleStart = (event) => {
    event.preventDefault();
    onStart?.(prompt.trim());
  };

  return (
    <div className="sx-welcome">

      <main className="sx-container">

        {/* NAVIGATION */}

        <header className="sx-navbar">

          <a href="#home" className="sx-logo">
            <span className="sx-logo-icon">✦</span>
            <span>Shezora<span className="sx-logo-x">X</span></span>
          </a>

          <nav className="sx-navigation">
            <a className="active" href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </nav>

          <button
            className="sx-nav-button"
            onClick={() => onStart?.("")}
          >
            Try It Free <span>→</span>
          </button>

        </header>

        {/* HERO CONTENT */}

        <section className="sx-hero" id="home">

          <div className="sx-heading">

            <span className="sx-eyebrow">
              <span className="sx-status-dot"></span>
              YOUR INTELLIGENT AI COMPANION
            </span>

            <h1>
              Meet Your New
              <br />
              Intelligent <span>AI Companion</span>
            </h1>

            <p>
              Discover smarter conversations, explore new ideas,
              create amazing things and get more done with ShezoraX.
            </p>

            <form
              className="sx-input-wrapper"
              onSubmit={handleStart}
            >

              <span className="sx-input-icon">✧</span>

              <input
                type="text"
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="What would you like to explore?"
                aria-label="Your first message"
              />

              <button type="submit">
                Get Started <span>→</span>
              </button>

            </form>

            <div className="sx-trust">
              <span className="sx-green-dot"></span>
              Your intelligent companion is ready
            </div>

          </div>

          {/* CHARACTER AND VISUAL SECTION */}

          <div className="sx-character-area">

            <div className="sx-character-glow"></div>

            <TriangleBackground />

            <div className="sx-message sx-message-left">

              <span className="sx-message-name">
                ✦ SHEZORAX
              </span>

              <p>
                Hi! How can I help you bring your ideas to life today?
              </p>

            </div>

            <div className="sx-message sx-message-right">

              <span className="sx-message-name">
                YOU <small>NOW</small>
              </span>

              <p>
                Can you help me with my next project?
              </p>

            </div>

            <div className="sx-message sx-message-bottom">
              <p>
                Absolutely! Let's make it happen.
              </p>
            </div>

            <img
              className="sx-character-image"
              src="/shezorax-welcome-girl.png"
              alt="Woman using a smartphone"
              draggable="false"
            />

          </div>

        </section>

        {/* FEATURES */}

        <section className="sx-features" id="features">

          <article className="sx-feature">
            <span className="sx-feature-icon">✧</span>
            <div>
              <h3>Smart Conversations</h3>
              <p>Get intelligent answers and assistance.</p>
            </div>
          </article>

          <article className="sx-feature">
            <span className="sx-feature-icon">◇</span>
            <div>
              <h3>Creative Thinking</h3>
              <p>Turn your ideas into something amazing.</p>
            </div>
          </article>

          <article className="sx-feature">
            <span className="sx-feature-icon">◎</span>
            <div>
              <h3>Everyday Productivity</h3>
              <p>Learn, plan and accomplish more.</p>
            </div>
          </article>

        </section>

        {/* FOOTER */}

        <footer className="sx-footer" id="about">
          <span>ShezoraX © 2026</span>
          <span>Your Intelligent AI Companion.</span>
        </footer>

      </main>

    </div>
  );
}
