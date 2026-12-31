export default function Projects() {
  return (
    <div id="lap" role="dialog" aria-label="My projects, on the laptop" hidden>
      <div id="veil" />
      <div id="os">
        <div className="scr">
          <div className="osbar">
            <button id="back" />
            <span id="ttl" />
            <button id="off" aria-label="Close the laptop">
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M11 2v8M6 5a8 8 0 1 0 10 0" />
              </svg>
            </button>
          </div>
          <div className="view">
            <div id="osc" tabIndex="0" aria-label="Cards">
              <div id="tall">
                <div id="stage">
                  <div className="head">
                    <h2>My projects</h2>
                    <p />
                  </div>
                  <div id="cards">
                    <div id="world" />
                  </div>
                  <div id="cap">
                    <h3 />
                    <p />
                    <a className="lk">Open the card</a>
                  </div>
                  <div id="piles" />
                </div>
              </div>
            </div>
            <div id="detail" hidden tabIndex="-1" />
          </div>
        </div>
        <div className="deck" />
      </div>
    </div>
  );
}
