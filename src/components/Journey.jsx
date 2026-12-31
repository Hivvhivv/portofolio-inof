export default function Journey() {
  return (
    <section className="scene" tabIndex="-1" id="s-journey" aria-label="My journey" hidden>
      <div id="jsc" tabIndex="0" aria-label="A road drawn on paper, scroll to follow it">
        <div id="jtall">
          <div id="jst">
            <svg aria-hidden="true" />
          </div>
        </div>
      </div>
      <p className="tip" id="jtip">
        Scroll to draw the road
      </p>
    </section>
  );
}
