import "./App.css";

function App() {
  return (
    <div className="container">

      <header className="header">
        <h1>Jayant Singh</h1>
        <p>AI & ML Student | KIET Group of Institutions</p>
        <p>Email: jayant8920@gmail.com | Phone: +91-7703952559</p>
      </header>

      <section className="section">
        <h2>Profile</h2>
        <p>
          Motivated Artificial Intelligence and Machine Learning student with
          interest in building intelligent systems, web applications and
          solving real world problems using technology.
        </p>
      </section>

      <section className="section">
        <h2>Education</h2>
        <div className="item">
          <h3>
Senior Secondary (XII) – Science (PCM)
          </h3>
          <p>Kendriya Vidyalaya No.2, N.H.IV, Faridabad</p>
          <h3>B.Tech – CSE(AI & ML)</h3>
          <p>KIET Deemed to be University, Ghaziabad</p>
          <p>2024 – 2028</p>
        </div>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <ul>
          <li>Python</li>
          <li>JavaScript</li>
          <li>C++</li>
          <li>Machine Learning Basics</li>
          <li>Java</li>
        </ul>
      </section>

      <section className="section">
        <h2>Projects</h2>

        <div className="item">
          <h3>ShopEZ – E-Commerce Platform</h3>
          <p>MERN stack application with product listing and API backend.</p>
        </div>

        <div className="item">
          <h3>SAAR – Smart Autonomous Agro Rover</h3>
          <p>
            Solar powered AI rover designed for precision agriculture in
            Indian farms.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Achievements</h2>
        <ul>
          <li>Attended IIT Roorkee Career Odyssey</li>
          <li>Actively learning AI & ML development</li>
        </ul>
      </section>

    </div>
  );
}

export default App;