import { Routes, Route } from 'react-router-dom';

import InicioPage from '../pages/InicioPage';
import FilmesPage from '../pages/FilmesPage';
import DetFilmePage from '../pages/DetFilmePage';
import ContatoPage from '../pages/ContatoPage';

function Router() {
  return (
    <Routes>
      <Route path="/" element={<InicioPage />} />
      <Route path="/filmes" element={<FilmesPage />} />
      <Route path="/filmes/:id" element={<DetFilmePage />} />
     <Route path="/contato" element={<ContatoPage />} />

    </Routes>
  );
}

export default Router;
