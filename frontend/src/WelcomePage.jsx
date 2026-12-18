import React, { useState } from "react";
import {
  MessageCircle,
  Lightbulb,
  CalendarCheck
} from "lucide-react";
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


<div className="sx-auth-buttons">
  <button type="button" className="sx-auth-button">
    <svg viewBox="0 0 48 48" className="sx-google-icon" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 38.07 46.98 31.92 46.98 24.55z"/>
      <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
    Continue with Google
  </button>

  <button type="button" className="sx-auth-button">
    <svg viewBox="0 0 384 512" className="sx-apple-icon" aria-hidden="true">
      <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.8-44.6-35.6-2.8-74.5 20.8-88.8 20.8-15.1 0-49.6-19.8-76.7-19.8C62.5 141.3 0 184.1 0 273.7c0 26.5 4.9 53.9 14.7 82.1 13.1 36.7 60.4 126.6 109.7 125.1 25.8-.6 44-18.3 77-18.3 32 0 48.9 18.3 77.7 18.3 49.7-.7 92.5-82.4 105-119.2-66.7-31.4-65.4-91.1-65.4-93zm-56.6-164.3c27.4-32.5 24.9-62.2 24.1-72.9-24.2 1.4-52.2 16.5-68.1 35-17.5 19.8-27.8 44.3-25.6 72 26.2 2 50.1-11.5 69.6-34.1z"/>
    </svg>
    Continue with Apple
  </button>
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
    <span className="sx-feature-icon">
      <MessageCircle size={21} strokeWidth={1.8} />
    </span>
    <div>
      <h3>Smart Conversations</h3>
      <p>Get intelligent answers and assistance.</p>
    </div>
  </article>

  <article className="sx-feature">
    <span className="sx-feature-icon">
      <Lightbulb size={21} strokeWidth={1.8} />
    </span>
    <div>
      <h3>Creative Thinking</h3>
      <p>Turn your ideas into something amazing.</p>
    </div>
  </article>

  <article className="sx-feature">
    <span className="sx-feature-icon">
      <CalendarCheck size={21} strokeWidth={1.8} />
    </span>
    <div>
      <h3>Everyday Productivity</h3>
      <p>Learn, plan and accomplish more.</p>
    </div>
  </article>

</section>

        {/* FOOTER */}

        <footer className="sx-footer" id="about">
  <span>ShezoraX © 2026. All Rights Reserved.</span>
  <span>Your Intelligent AI Companion. Built with Intelligence.</span>
</footer>

      </main>

    </div>
  );
}
