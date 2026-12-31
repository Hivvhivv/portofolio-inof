export default function Interests() {
  return (
    <section className="scene" tabIndex="-1" id="s-interests" aria-label="My interests" hidden>
      <div className="book" id="book">
        <div className="bk">
          <div className="pg l">
            <p style={{ margin: 'auto', font: '30px/1.2 var(--hand)', textAlign: 'center' }}>
              This book belongs to
              <br />
              Inof
            </p>
          </div>
          <div className="pg r">
            <h3>The rest is still empty.</h3>
            <p>That’s the good part. There’s room for whatever I get curious about next.</p>
          </div>
          <div className="leaf">
            <div className="pg r">
              <h3>Things I like</h3>
              <button className="chap" data-n="1">
                UI/UX Design
              </button>
              <button className="chap" data-n="3">
                Data Analytics
              </button>
              <button className="chap" data-n="5">
                Project Management
              </button>
              <button className="chap" data-n="7">
                Photography and coffee
              </button>
            </div>
            <div className="pg l">
              <h3>UI/UX Design</h3>
              <p>
                Making screens that explain themselves: clear flows, honest buttons, and small
                details that make something nice to use.
              </p>
              <svg className="sk" viewBox="0 0 320 200" aria-hidden="true">
                <path d="M34 14L288 10L292 186L30 190Z" />
                <path d="M33 42L289 39M50 27h4M66 27h4M82 27h4" />
                <path d="M56 66L150 63L152 124L54 126Z" />
                <path d="M55 125L92 88L116 110L132 96L152 118" />
                <path d="M174 72h88M174 90h72M174 108h84" />
                <path className="h" d="M174 140L250 138L252 164L172 166Z" />
                <path className="h" d="M262 152l30 26l-14 2l-6 14z" />
              </svg>
              <p className="no">
                <a href="#blooming">See it on the laptop</a>
              </p>
            </div>
          </div>
          <div className="leaf">
            <div className="pg r">
              <p>One button, a hundred opinions. What’s yours?</p>
              <div className="play">
                <button className="demo" id="demo">
                  Press me
                </button>
              </div>
              <label htmlFor="rad">Corners</label>
              <input type="range" id="rad" min="0" max="36" defaultValue="8" />
            </div>
            <div className="pg l">
              <h3>Data Analytics</h3>
              <p>
                Turning messy tables into an answer someone can act on. Most of the work is putting
                things in the right order.
              </p>
              <svg className="sk" viewBox="0 0 320 200" aria-hidden="true">
                <path d="M24 20L110 18L112 96L22 98ZM23 44L111 42M23 70L111 68M52 20L54 97M82 19L83 97" />
                <path className="h" d="M126 60C146 44 160 46 176 58M164 46L178 60L162 68" />
                <path d="M196 18V174H306" />
                <path d="M212 172V128H230V172M242 172V100H260V172M272 172V62H290V172" />
                <path className="h" d="M206 112L250 78L298 30M280 32L300 28L300 48" />
              </svg>
              <p className="no">
                <a href="#skill-database">See it on the laptop</a>
              </p>
            </div>
          </div>
          <div className="leaf">
            <div className="pg r">
              <p id="bmsg">Which one matters most? Hard to say.</p>
              <div className="play">
                <div className="bars" id="bars" />
              </div>
              <button className="pb" id="sort">
                Sort it
              </button>
            </div>
            <div className="pg l">
              <h3>Project Management</h3>
              <p>
                Keeping people, deadlines and ideas pointed in the same direction, one small
                finished thing at a time.
              </p>
              <svg className="sk" viewBox="0 0 320 200" aria-hidden="true">
                <path d="M22 24V180H304" />
                <path d="M40 44H110V64H40ZM92 82H176V102H92ZM150 120H232V140H150Z" />
                <path
                  className="h"
                  d="M262 160V84M262 86C280 76 290 96 306 86V116C290 126 280 106 262 116"
                />
                <path d="M112 54C130 56 134 66 134 80M178 92C196 94 200 104 200 118M234 130C248 132 254 142 254 156" />
              </svg>
              <p className="no">
                <a href="#fun-learning">See it on the laptop</a>
              </p>
            </div>
          </div>
          <div className="leaf">
            <div className="pg r">
              <p id="pmsg">Tick the list and get us there.</p>
              <div className="play">
                <div className="todo" id="todo">
                  <label>
                    <input type="checkbox" id="t1" />
                    Agree on the goal
                  </label>
                  <label>
                    <input type="checkbox" id="t2" />
                    Split the work
                  </label>
                  <label>
                    <input type="checkbox" id="t3" />
                    Check in early
                  </label>
                  <label>
                    <input type="checkbox" id="t4" />
                    Ship it
                  </label>
                </div>
              </div>
              <div className="way">
                <i id="way" />
              </div>
            </div>
            <div className="pg l">
              <h3>Also, always</h3>
              <p>A camera within reach, because good light doesn’t wait.</p>
              <svg className="sk" viewBox="0 0 320 200" aria-hidden="true">
                <path d="M70 62L118 60L130 36L190 34L202 58L252 58L256 164L66 168Z" />
                <circle cx="160" cy="112" r="38" />
                <circle cx="160" cy="112" r="22" />
                <path d="M84 78h20" />
                <path className="h" d="M276 40l22 -16M284 62l28 -4M264 24l8 -20" />
              </svg>
              <p style={{ marginTop: '14px' }}>
                And an iced coffee that says “good ideas” on the cup, so it counts as work.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="turn">
        <button id="pprev">Previous</button>
        <button id="pnext">Turn the page</button>
      </div>
    </section>
  );
}
