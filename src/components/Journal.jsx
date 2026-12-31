export default function Journal() {
  return (
    <section className="scene" tabIndex="-1" id="s-journal" aria-label="My space" hidden>
      <div className="tint" />
      <div className="beam" />
      <div className="bulb" />
      <div className="shade2" />
      <div className="jl">
        <svg
          id="clock"
          viewBox="0 0 200 200"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path
            d="M101 7C44 4 6 46 8 101C10 158 50 194 102 192C156 190 194 152 192 98C190 44 152 9 95 9"
            fill="#1d100a59"
          />
          <g id="ticks" />
          <path id="hh" d="M100 104V58" strokeWidth="9" />
          <path id="mh" d="M100 108V32" />
          <circle cx="100" cy="100" r="5" fill="#fff" />
        </svg>
        <div className="jx" aria-live="polite">
          <p id="jh" />
          <h2 id="jt" style={{ transform: 'none' }} />
          <p id="jp" />
        </div>
        <input
          type="range"
          id="hour"
          min="6"
          max="23"
          step="0.05"
          defaultValue="7"
          aria-label="Time of day"
        />
      </div>
      <p className="tip">Turn the clock. Sample notes.</p>
    </section>
  );
}
