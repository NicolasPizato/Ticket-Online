import { Button } from '@mui/material';

function FilmeButton({ children, ...props }) {
  return (
    <Button variant="contained" color="secondary" {...props}>
      {children}
    </Button>
  );
}

export default FilmeButton;
