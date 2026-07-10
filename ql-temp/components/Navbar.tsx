export default function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        padding: "20px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#ffffff",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2
        style={{
          color: "#0B5FA5",
          fontWeight: "bold",
          margin: 0,
        }}
      >
        Quirófanos Llanogrande
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
        }}
      >
        <a href="#">Inicio</a>
        <a href="#">Especialidades</a>
        <a href="#">Turismo Médico</a>
        <a href="#">Médicos</a>
        <a href="#">Contacto</a>

        <button
          style={{
            background: "#0B5FA5",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Agendar Cirugía
        </button>
      </div>
    </nav>
  );
}
