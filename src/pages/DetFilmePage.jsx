import { useParams, useNavigate } from "react-router-dom";
import filmes from "../data/filmes";
import TemplateDetFilmePage from "../templates/TemplateDetFilmePage";
import { Typography, Button } from "@mui/material";

function DetFilmePage() {
  const { id } = useParams();

  const navigate = useNavigate();
  const filme = filmes.find((f) => f.id === id);

  if (!filme) return <p>Filme não encontrado.</p>;

  return (
    <TemplateDetFilmePage>
      <img src={filme.cartaz} alt={filme.nome} style={{ maxWidth: "250px" }} />
      <Typography variant="h4">{filme.nome}</Typography>
      <Typography>{filme.genero}</Typography>
      <Typography>Classificação: +{filme.idade_indicada}</Typography>
      <Typography sx={{ my: 2 }}>{filme.sinopse}</Typography>
      <Button variant="outlined" onClick={() => navigate(-1)}>
        Voltar
      </Button>
    </TemplateDetFilmePage>
  );
}

export default DetFilmePage;
