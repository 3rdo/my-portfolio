function Home() {
  return (
    <main className="home-page">

      <section id="intro" className="section intro-section">
        <h1>Camilo Ocampo</h1>
        <p>Aspiring web developer and creative thinker</p>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I'm a student learning web development. I love building things with
          code and exploring new technologies. Currently studying at California State University San Marcos.
        </p>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="projects-grid">
          <ProjectCard
            title="NBA Pack Opening"
            desc="Application that opens NBA Packs with Player Rarities on Java."
          />
          <ProjectCard
            title="Card Collect"
            desc="Program that keeps track of pokemon card prices utilizing TCGIndex API."
          />
          <ProjectCard
            title="MyPortfolio"
            desc="A portfolio website (this one!)."
          />
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: therdocampo9@gmail.com</p>
        <p>GitHub: github.com/3rdo</p>
      </section>
    </main>
  );
}

function ProjectCard({ title, desc }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

export default Home;