import { Card, CardMedia, CardContent, Typography } from '@mui/material';
import FilmeButton from '../../atoms/Button/FilmeButton';
import { Link } from 'react-router-dom';

function FilmeCard({ filme }) {
  return (
    <Card sx={{ maxWidth: 250 }}>
      <CardMedia
        component="img"
        height="350"
        image={filme.cartaz}
        alt={filme.nome}
      />
      <CardContent>
        <Typography variant="h6">{filme.nome}</Typography>
        <Typography variant="body2">{filme.genero}</Typography>
        <Typography variant="body2">+{filme.idade_indicada}</Typography>
        <FilmeButton
          component={Link}
          to={`/filmes/${filme.id}`}
          sx={{ mt: 1 }}
        >
          Ver mais
        </FilmeButton>
      </CardContent>
    </Card>
  );
}

export default FilmeCard;
