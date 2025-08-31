import TemplateInicioPage from "../templates/TemplateInicioPage";
import styles from "../templates/TemplateInicioPage.module.css";

function InicioPage() {
  return (
    <TemplateInicioPage>
      <img
        src="/fachada_cinema.jpg"
        alt="Fachada do Cinema"
        className={styles.image}
      />
    </TemplateInicioPage>
  );
}

export default InicioPage;
