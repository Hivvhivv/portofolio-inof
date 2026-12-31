export default function About() {
  return (
    <section className="scene" tabIndex="-1" id="s-about" aria-label="About me" hidden>
      <div className="dark" />
      <h2>About me</h2>
      {/* open: readable right away, the lamp finds the others */}
      <p
        className="fact open lit"
        style={{ '--x': '10%', '--y': '26%', '--py': '19%' }}
      >
        I study Information Systems at BINUS University.
      </p>
      <p
        className="fact open lit"
        style={{ '--x': '13%', '--y': '35%', '--py': '27.5%', '--a': '1deg', '--m': '50%' }}
      >
        I like the place where technology meets design.
      </p>
      <p
        className="fact open lit"
        style={{ '--x': '10%', '--y': '44%', '--py': '36%', '--a': '-1deg', '--m': '50%' }}
      >
        I build websites and design apps in Figma.
      </p>
      <p
        className="fact"
        style={{ '--x': '14%', '--y': '55%', '--py': '44.5%', '--m': '26%' }}
      >
        Ich lerne Deutsch. Slowly.
      </p>
      <p
        className="fact"
        style={{ '--x': '76%', '--y': '55%', '--py': '50.5%', '--a': '2deg', '--m': '20%' }}
      >
        Runs on iced coffee.
      </p>
      <p
        className="fact"
        style={{ '--x': '27%', '--y': '64%', '--py': '56.5%', '--a': '-3deg', '--m': '40%' }}
      >
        Quick to adapt, always after something new to learn.
      </p>
      <p
        className="fact"
        style={{ '--x': '74%', '--y': '69%', '--py': '65%', '--a': '-2deg', '--m': '22%' }}
      >
        I taught young children in Palmerah as a volunteer.
      </p>
      <p
        className="fact"
        style={{ '--x': '9%', '--y': '78%', '--py': '73.5%', '--a': '1deg', '--m': '38%' }}
      >
        A camera within reach, because good light doesn’t wait.
      </p>
      <p className="tip">
        <span id="found" />
        <button id="lights">Lights on</button>
      </p>
    </section>
  );
}
