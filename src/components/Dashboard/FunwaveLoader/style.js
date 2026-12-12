export const funwaveLoaderClassNames = {
  root: "fw-loader-root",
  inner: "fw-loader-inner",
  badgeWrap: "fw-loader-badge-wrap",
  badgeSvg: "fw-loader-badge-svg",
  wordmark: "fw-loader-wordmark",
  tagline: "fw-loader-tagline",
  barTrack: "fw-loader-bar-track",
  barFill: "fw-loader-bar-fill",
};

export const funwaveLoaderCss = `
.fw-loader-root {
  min-height: 100vh;
  width: 100%;
  display: grid;
  place-items: center;
  background: var(--background);
  padding: 1.5rem;
}

.fw-loader-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;
}

.fw-loader-badge-wrap {
  position: relative;
  width: 220px;
  height: 112px;
  display: grid;
  place-items: center;
  animation: fwPulse 1.8s ease-in-out infinite;
  filter: drop-shadow(0 12px 28px rgba(230, 35, 41, 0.35));
}

.fw-loader-badge-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.fw-loader-wordmark {
  position: relative;
  z-index: 1;
  margin: -0.35rem 0 0;
  font-size: 2.35rem;
  font-weight: 800;
  font-style: italic;
  letter-spacing: -0.04em;
  color: #ffffff;
  line-height: 1;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
}

.fw-loader-tagline {
  position: relative;
  z-index: 1;
  margin: -1.45rem 0 0;
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: rgba(255, 255, 255, 0.92);
}

.fw-loader-bar-track {
  width: 180px;
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, #e62329 18%, var(--border));
  overflow: hidden;
}

.fw-loader-bar-fill {
  display: block;
  width: 45%;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #e62329 0%, #facc15 100%);
  animation: fwSlide 1.2s ease-in-out infinite;
}

@keyframes fwPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
}

@keyframes fwSlide {
  0% {
    transform: translateX(-110%);
  }
  100% {
    transform: translateX(250%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fw-loader-badge-wrap,
  .fw-loader-bar-fill {
    animation: none;
  }
}
`;
