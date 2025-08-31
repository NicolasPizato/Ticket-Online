import styles from "./TemplateInicioPage.module.css";

function TemplateInicioPage({ children }) {
  return (
    <div className={styles.container}>
      {children}
    </div>
  );
}

export default TemplateInicioPage;
