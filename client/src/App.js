import './App.css';
import { BrowserRouter, Routes, Route, useNavigate, useParams, Link } from "react-router-dom";
import Ex1 from "./logic/Exercice1";
import Ex2 from "./logic/Exercice2";
import Ex3 from "./logic/Exercice3";
import Ex4 from "./logic/Exercice4";
import Ex5 from "./logic/Exercice5";
import Ex6 from "./logic/Exercice6";
import Ex7 from "./logic/Exercice7";
import Ex8 from "./logic/Exercice8";

const exercises = [
  { id: 1, name: "Addition", desc: "Fonctions view et pure pour additionner deux nombres", component: Ex1 },
  { id: 2, name: "Conversion Ether/Wei", desc: "Convertir des montants entre Ether et Wei (10¹⁸)", component: Ex2 },
  { id: 3, name: "Gestion de chaînes", desc: "Manipulation de strings : concat, longueur, comparaison", component: Ex3 },
  { id: 4, name: "Signe d'un entier", desc: "Vérifier si un nombre entier est strictement positif", component: Ex4 },
  { id: 5, name: "Parité", desc: "Tester si un nombre est pair ou impair", component: Ex5 },
  { id: 6, name: "Tableau dynamique", desc: "Stocker une liste de nombres et calculer leur somme", component: Ex6 },
  { id: 7, name: "Héritage OOP", desc: "Contrat abstrait Forme et contrat concret Rectangle", component: Ex7 },
  { id: 8, name: "Paiements ETH", desc: "msg.sender, msg.value, payable, transfer()", component: Ex8 },
];

// Nav

function Nav({ showBack }) {
  return (
    <nav className="nav">
      <Link className="nav-logo" to="/">⬡ SOLIDITY LAB</Link>
      {showBack && (
        <Link className="nav-back" to="/">← Accueil</Link>
      )}
    </nav>
  );
}

// Landing page 

function Landing() {
  return (
    <div className="landing">
      <div className="hero">
        <div className="hero-orbs">
          <div className="orb orb1" />
          <div className="orb orb2" />
          <div className="orb orb3" />
        </div>
        <div className="hero-grid" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-tag">Exercices Solidity — Blockchain</div>
          <h1 className="hero-title">
            <span className="line1">Apprendre</span>
            <span className="line2">Solidity</span>
          </h1>
          <p className="hero-sub">
            8 exercices interactifs pour maîtriser les bases du développement de smart contracts sur Ethereum.
          </p>
          <button
            className="hero-cta"
            onClick={() => document.getElementById("exercises").scrollIntoView({ behavior: "smooth" })}
          >
            Commencer →
          </button>
        </div>
      </div>

      <div className="section" id="exercises">
        <div className="section-label">curriculum</div>
        <h2 className="section-title">Les exercices</h2>
        <div className="ex-grid">
          {exercises.map(ex => (
            <Link key={ex.id} className="ex-card" to={`/exercise/${ex.id}`}>
              <div className="ex-num">EX — 0{ex.id}</div>
              <div className="ex-name">{ex.name}</div>
              <div className="ex-desc">{ex.desc}</div>
              <span className="ex-arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// Exercise page 

function ExercisePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const current = exercises.find(ex => ex.id === Number(id));

  if (!current) {
    return (
      <div className="ex-page">
        <p>Exercice introuvable.</p>
        <button className="btn" onClick={() => navigate("/")}>← Accueil</button>
      </div>
    );
  }

  const ExComponent = current.component;

  return (
    <div className="ex-page">
      <div className="ex-page-num">Exercice 0{current.id}</div>
      <h1 className="ex-page-title">{current.name}</h1>
      <p className="ex-page-desc">{current.desc}</p>
      <ExComponent />
      <div style={{ display: "flex", gap: "0.8rem", marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid var(--border)" }}>
        {current.id > 1 && (
          <button className="btn-ghost" onClick={() => navigate(`/exercise/${current.id - 1}`)}>
            ← Ex {current.id - 1}
          </button>
        )}
        {current.id < 8 && (
          <button className="btn" onClick={() => navigate(`/exercise/${current.id + 1}`)}>
            Ex {current.id + 1} →
          </button>
        )}
      </div>
    </div>
  );
}

// Layout wrapper (shared nav)

function Layout() {
  const { id } = useParams();
  return (
    <div className="app">
      <Nav showBack={!!id} />
      <Routes>
        <Route index element={<Landing />} />
        <Route path="exercise/:id" element={<ExercisePage />} />
      </Routes>
    </div>
  );
}

// Root

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Layout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;