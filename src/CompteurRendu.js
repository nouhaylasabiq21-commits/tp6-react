import { useRef, useState, useEffect } from 'react';

function CompteurRendu() {
  const [texte, setTexte] = useState('');
  const compteur = useRef(0);

  useEffect(() => {
    compteur.current += 1;
  });

  return (
    <div>
      <input
        type="text"
        placeholder="Tape quelque chose..."
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
      />

      <p>Nombre de rendus : {compteur.current}</p>
    </div>
  );
}

export default CompteurRendu;