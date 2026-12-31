export default function Contact() {
  return (
    <section className="scene" tabIndex="-1" id="s-contact" aria-label="Contact" hidden>
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
        stroke="#f6dfc2"
        strokeLinecap="round"
      >
        <path
          d="M-40 430C180 330 260 560 470 440S760 250 1040 380"
          strokeWidth="46"
          opacity=".35"
        />
        <path d="M-40 210C140 120 330 270 520 170S860 60 1040 150" strokeWidth="30" opacity=".3" />
        <path d="M240 640C330 520 560 600 660 500" strokeWidth="22" opacity=".28" />
      </svg>
      <h2>Let’s talk over coffee</h2>
      <div id="straw" />
      <div id="ices" />
      <p className="msg" id="msg" aria-live="polite">
        Stir the ice, then pick a cube.
      </p>
    </section>
  );
}
