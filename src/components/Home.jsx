export default function Home() {
  return (
    <section id="home">
      <div className="room" id="room">
        <div className="track">
          <div className="cam" id="cam">
            <img
              src="room.jpg"
              width="1672"
              height="941"
              alt="A warm study corner: a BINUS University jacket on a chair, a lamp, a laptop, iced coffee, books and photos on the wall"
            />
            <div id="scrn">
              <i />
            </div>
            <div className="glow" />
            <div className="shade" />
            <div className="dim" />
            <svg className="marks" viewBox="0 0 1672 941" aria-hidden="true">
              <g id="m-about">
                <text
                  x="612"
                  y="418"
                  textLength="98"
                  lengthAdjust="spacingAndGlyphs"
                  transform="rotate(-9 612 418)"
                >
                  About Me
                </text>
                <path pathLength="1" d="M672 424C676 452 664 470 700 548" />
                <path pathLength="1" d="M682 538L701 550L706 528" />
              </g>
              <g id="m-projects">
                <text
                  x="884"
                  y="498"
                  textLength="118"
                  lengthAdjust="spacingAndGlyphs"
                  transform="rotate(-8 884 498)"
                >
                  My Projects
                </text>
                <path pathLength="1" d="M1015 480C1030 492 1031 508 1027 532" />
                <path pathLength="1" d="M1017 520L1026 533L1035 522" />
              </g>
              <g id="m-journey">
                <text
                  x="1174"
                  y="186"
                  textLength="122"
                  lengthAdjust="spacingAndGlyphs"
                  transform="rotate(-1 1174 186)"
                >
                  My Journey
                </text>
                <path pathLength="1" d="M1160 172C1128 172 1108 190 1098 220" />
                <path pathLength="1" d="M1095 206L1097 221L1111 214" />
              </g>
              <g id="m-contact">
                <text
                  x="1100"
                  y="478"
                  textLength="112"
                  lengthAdjust="spacingAndGlyphs"
                  transform="rotate(-6 1100 478)"
                >
                  Contact Me
                </text>
                <path pathLength="1" d="M1222 462C1252 480 1254 526 1236 562" />
                <path pathLength="1" d="M1231 546L1235 564L1249 553" />
              </g>
              <g id="m-interests">
                <text
                  x="1414"
                  y="450"
                  textLength="128"
                  lengthAdjust="spacingAndGlyphs"
                  transform="rotate(-9 1414 450)"
                >
                  My Interests
                </text>
                <path pathLength="1" d="M1511 455C1518 484 1508 502 1489 522" />
                <path pathLength="1" d="M1491 507L1488 523L1503 520" />
              </g>
              <g id="m-journal">
                <text
                  x="284"
                  y="738"
                  textLength="96"
                  lengthAdjust="spacingAndGlyphs"
                  transform="rotate(-9 284 738)"
                >
                  My Space
                </text>
                <path pathLength="1" d="M356 742C372 760 394 764 420 755" />
                <path pathLength="1" d="M408 749L421 755L411 765" />
              </g>
            </svg>
          </div>
          <div className="copy">
            <h1>
              Hi, I’m
              <br />
              Inof Raditia Pratama
            </h1>
            <svg viewBox="0 0 340 34" aria-hidden="true">
              <path
                d="M2 32C90 14 210 4 338 3C230 9 120 18 2 32Z"
                fill="#fff"
                stroke="#fff"
                strokeWidth="2"
              />
            </svg>
            <p>
              Information Systems Student at BINUS University with a passion for technology, design,
              and self-growth.
            </p>
            <a href="#journey">
              Explore My Journey <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
