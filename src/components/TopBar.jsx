export default function TopBar() {
  return (
    <header id="bar" className="bar" data-at="home">
      <a className="logo" href="#home">
        Inof.
      </a>
      <nav aria-label="Main">
        <a href="#home" className="on" aria-current="page">
          home
        </a>
        <a href="#about">about</a>
        <a href="#journey">journey</a>
        <a href="#projects">projects</a>
        <a href="#interests">interests</a>
        <a href="#journal">journal</a>
        <a href="#contact">contact</a>
      </nav>
      <button id="sun" aria-label="Night light" aria-pressed="false">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="6" />
          <path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3" />
        </svg>
      </button>
    </header>
  );
}
