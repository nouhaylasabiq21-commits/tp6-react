import './App.css';
import Compteur from './Compteur';
import FocusInput from './FocusInput';
import CompteurRendu from './CompteurRendu';
import ListeArticles from './ListeArticles';
import Timer from './Timer';

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1 className="title">TP Hooks Avancés – Niveau Débutant</h1>
        <p className="subtitle">
          useReducer, useRef, useEffect et hook personnalisé useFetch
        </p>

        <div className="grid">
          <div className="card">
            <h2>Compteur avec useReducer</h2>
            <Compteur />
          </div>

          <div className="card">
            <h2>Mettre le focus avec useRef</h2>
            <FocusInput />
          </div>

          <div className="card">
            <h2>Compteur de rendus</h2>
            <CompteurRendu />
          </div>

          <div className="card full">
            <h2>Liste d’articles avec useFetch</h2>
            <ListeArticles />
          </div>

          <div className="card full">
            <h2>Timer avec nettoyage d’effet</h2>
            <Timer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;