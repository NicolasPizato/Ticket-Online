import { useState } from "react";
import TemplateContatoPage from "../templates/TemplateContatoPage";
import { Typography, Button, TextField, FormControlLabel, Checkbox, FormHelperText } from "@mui/material";
import styles from "./ContatoPage.module.css";

function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
    aceitaTermos: false
  });

  const [errors, setErrors] = useState({
    nome: "",
    email: "",
    mensagem: "",
    aceitaTermos: ""
  });

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [id]: "" })); // limpa erro ao digitar ou clicar
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nome.trim()) newErrors.nome = "Por favor, preencha seu nome";
    if (!formData.email.trim()) newErrors.email = "Por favor, preencha seu email";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Por favor, insira um email válido";
    if (!formData.mensagem.trim())
      newErrors.mensagem = "Por favor, escreva sua mensagem";
    if (!formData.aceitaTermos)
      newErrors.aceitaTermos = "Você deve aceitar os termos para continuar";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0; // true se não tem erros
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return; // bloqueia envio se houver erros

    alert("Mensagem enviada com sucesso!");
    setFormData({
      nome: "",
      email: "",
      mensagem: "",
      aceitaTermos: false
    });
  };

  return (
    <TemplateContatoPage>
      <Typography variant="h4" gutterBottom>
        Contato
      </Typography>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <TextField
          id="nome"
          label="Nome"
          value={formData.nome}
          onChange={handleChange}
          error={!!errors.nome}
          helperText={errors.nome}
          fullWidth
          required
        />
        <TextField
          id="email"
          label="Email"
          value={formData.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
          fullWidth
          required
          type="email"
        />
        <TextField
          id="mensagem"
          label="Mensagem"
          value={formData.mensagem}
          onChange={handleChange}
          error={!!errors.mensagem}
          helperText={errors.mensagem}
          fullWidth
          required
          multiline
          rows={4}
        />
        <FormControlLabel
          control={
            <Checkbox
              id="aceitaTermos"
              checked={formData.aceitaTermos}
              onChange={handleChange}
              color="primary"
            />
          }
          label="Aceito os termos e condições"
        />
        {errors.aceitaTermos && (
          <FormHelperText error>{errors.aceitaTermos}</FormHelperText>
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
        >
          Enviar
        </Button>
      </form>
    </TemplateContatoPage>
  );
}

export default ContatoPage;
