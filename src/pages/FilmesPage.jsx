import React from "react";
import { useNavigate } from "react-router-dom";
import filmes from "../data/filmes";
import styles from "./FilmesPage.module.css";

function FilmesPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Filmes em Cartaz</h1>
      <div className={styles.grid}>
        {filmes.map((filme) => (
          <div
            key={filme.id}
            className={styles.card}
            onClick={() => navigate(`/filmes/${filme.id}`)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => { if (e.key === 'Enter') navigate(`/filmes/${filme.id}`); }}
          >
            <img src={filme.cartaz} alt={filme.nome} />
            <div className={styles.cardTitle}>{filme.nome}</div>
            <div className={styles.cardGenre}>{filme.genero}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FilmesPage;
