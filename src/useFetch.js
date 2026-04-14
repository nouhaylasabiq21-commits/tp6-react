import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Erreur de chargement');
        }
        return res.json();
      })
      .then((data) => {
        setData(data);
        setChargement(false);
      })
      .catch((err) => {
        setErreur(err);
        setChargement(false);
      });
  }, [url]);

  return { data, chargement, erreur };
}

export default useFetch;