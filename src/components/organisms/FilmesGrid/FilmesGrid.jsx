import { Grid } from '@mui/material';
import FilmeCard from '../../molecules/FilmeCard/FilmeCard';

function FilmesGrid({ filmes }) {
  return (
    <Grid container spacing={3} justifyContent="center">
      {filmes.map((filme) => (
        <Grid item key={filme.id}>
          <FilmeCard filme={filme} />
        </Grid>
      ))}
    </Grid>
  );
}

export default FilmesGrid;
