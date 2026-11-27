import React from "react";

export default function WelcomeScreen({ onSelectOption }) {
  return (
    <div style={styles.container}>
      <div style={styles.heroCard}>
        <h1 style={styles.title}>Nyikwa Ramogi</h1>

        <h2 style={styles.subtitle}>
          Luo Family History & Heritage
        </h2>

        <p style={styles.description}>
          Preserving the history, migration, clans and
          cultural heritage of the Luo people for present
          and future generations.
        </p>

        <p style={styles.credit}>
          Research by <strong>Rozenval Solutions</strong>
        </p>
      </div>

      <div style={styles.banner}>
        <h3 style={styles.bannerTitle}>📖 Discover Your Roots</h3>

        <p style={styles.bannerText}>
          Explore the clans of Siaya, Kisumu, Homabay
          and Migori Counties and learn their origins,
          migrations and historical connections.
        </p>
      </div>

      <div style={styles.menu}>
        <button
          style={styles.button}
          onClick={() => onSelectOption("clan")}
        >
          🏹 Explore Clans
        </button>

        <button
          style={styles.buttonSecondary}
          onClick={() => onSelectOption("comment")}
        >
          💬 Leave a Comment
        </button>
      </div>

      <footer style={styles.footer}>
        © 2026 Nyikwa Ramogi Luo Family History
        <br />
        Preserving Heritage Through Technology
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "2rem",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background:
      "linear-gradient(to bottom, #fdf8ee, #f4eee3)",
  },

  heroCard: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "2rem",
  },

  title: {
    fontSize: "3rem",
    color: "#5c3317",
    marginBottom: "0.5rem",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#8b4513",
    marginBottom: "1rem",
    fontWeight: "600",
  },

  description: {
    fontSize: "1.15rem",
    color: "#444",
    lineHeight: "1.8",
    maxWidth: "700px",
    margin: "0 auto",
  },

  credit: {
    marginTop: "1rem",
    color: "#666",
    fontSize: "1rem",
  },

  banner: {
    maxWidth: "800px",
    margin: "2rem auto",
    backgroundColor: "#fff8e8",
    border: "1px solid #e7d8b1",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },

  bannerTitle: {
    color: "#5c3317",
    marginBottom: "0.8rem",
  },

  bannerText: {
    color: "#555",
    lineHeight: "1.7",
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
    marginTop: "2rem",
  },

  button: {
    padding: "1rem 2rem",
    fontSize: "1.1rem",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#8b4513",
    color: "white",
    cursor: "pointer",
    width: "85%",
    maxWidth: "420px",
    fontWeight: "bold",
  },

  buttonSecondary: {
    padding: "1rem 2rem",
    fontSize: "1.1rem",
    borderRadius: "10px",
    border: "1px solid #8b4513",
    backgroundColor: "white",
    color: "#8b4513",
    cursor: "pointer",
    width: "85%",
    maxWidth: "420px",
    fontWeight: "bold",
  },

  footer: {
    marginTop: "3rem",
    color: "#777",
    fontSize: "0.9rem",
    lineHeight: "1.6",
  },
};