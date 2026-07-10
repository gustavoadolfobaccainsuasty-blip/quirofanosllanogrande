import Image from "next/image";

export default function Hero() {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0B4F8C 0%, #0E74C8 100%)",
        color: "#ffffff",
        padding: "80px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "50px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: 1, minWidth: "320px" }}>
          <h1
            style={{
              fontSize: "56px",
              fontWeight: "bold",
              lineHeight: 1.1,
              marginBottom: "20px",
            }}
          >
            Cirugía Ambulatoria
            <br />
            de Alta Complejidad
          </h1>

          <p
            style={{
              fontSize: "22px",
              lineHeight: 1.6,
              marginBottom: "35px",
            }}
          >
            Quirófanos Llanogrande ofrece tecnología de última generación,
            especialistas altamente calificados y una atención segura para
            pacientes nacionales e internacionales.
          </p>

          <button
            style={{
              background: "#ffffff",
              color: "#0B4F8C",
              border: "none",
              padding: "18px 40px",
              borderRadius: "10px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Agendar Valoración
          </button>
          <div
  style={{
    display: "flex",
    gap: "30px",
    marginTop: "40px",
    flexWrap: "wrap",
  }}
>
  <div>
    <h2 style={{ color: "#fff", margin: 0 }}>15.000+</h2>
    <small>Pacientes</small>
  </div>

  <div>
    <h2 style={{ color: "#fff", margin: 0 }}>12</h2>
    <small>Quirófanos</small>
  </div>

  <div>
    <h2 style={{ color: "#fff", margin: 0 }}>80+</h2>
    <small>Especialistas</small>
  </div>
</div>
        </div>

        <div style={{ flex: 1, textAlign: "center", minWidth: "320px" }}>
          <Image
            src="/hero/hero.jpg.jpeg"
            alt="Quirófanos Llanogrande"
            width={700}
            height={500}
            style={{
              width: "100%",
              maxWidth: "550px",
              height: "auto",
              borderRadius: "20px",
              objectFit: "cover",
              boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
            }}
          />
        </div>
      </div>
    </section>
  );
}