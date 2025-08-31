import { useForm } from "react-hook-form";
import { TextField, Button, FormControlLabel, Checkbox } from "@mui/material";

function ContatoForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (dados) => {
    console.log(dados);
    alert("Formulário enviado com sucesso!\n" + JSON.stringify(dados, null, 2));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        maxWidth: "500px",
        margin: "2rem auto",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <TextField
        label="E-mail"
        {...register("email", { required: "E-mail é obrigatório" })}
        error={!!errors.email}
        helperText={errors.email?.message}
        type="email"
        fullWidth
      />

      <TextField
        label="Assunto"
        {...register("assunto", { required: "Assunto é obrigatório" })}
        error={!!errors.assunto}
        helperText={errors.assunto?.message}
        fullWidth
      />

      <TextField
        label="Mensagem"
        {...register("mensagem", { required: "Mensagem é obrigatória" })}
        error={!!errors.mensagem}
        helperText={errors.mensagem?.message}
        multiline
        rows={4}
        fullWidth
      />

      <FormControlLabel
        control={<Checkbox {...register("urgente")} />}
        label="Marcar como urgente"
      />

      <Button type="submit" variant="contained" color="primary">
        Enviar
      </Button>
    </form>
  );
}

export default ContatoForm;
