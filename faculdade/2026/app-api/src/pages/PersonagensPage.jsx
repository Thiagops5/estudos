import { useEffect, useState } from 'react';
import PersonagemCard from '../components/PersonagemCard';
import api from '../utils/api';

const PersonagensPage = () => {
  const [personagens, setPersonagens] = useState([]);

  const [page, setPage] = useState(1);
  const maxPages = 42; // Total number of pages available in the API

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/character?page=${page}`);
        setPersonagens(response.data.results);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page]);
  return (
    <div>
      <h1>Personagens Page</h1>
      {loading && <p>Loading...</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {!loading &&
             personagens.map((personagem) => (
                <PersonagemCard key={personagem.id} personagem={personagem} />
            ))}
        </div>
        <div className="flex justify-center mt-4">
          <button onClick={() => setPage((prev) => Math.max(prev - 1, 1))} disabled={page === 1}>
            Previous
          </button>
          <span className="mx-2">{page} of {maxPages}</span>
          <button onClick={() => setPage((prev) => Math.min(prev + 1, maxPages))} disabled={page === maxPages}>
            Next
          </button>
        </div>
    </div>
  );
};

export default PersonagensPage;