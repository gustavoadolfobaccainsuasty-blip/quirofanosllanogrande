import Image from "next/image";

export default function Hero() {
  return (
    <section
      style={{
        background: "linear-gradient(135deg,#1B1A4B,#0B4F8C)",
        color: "#fff",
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
        <div
          style={{
            flex: 1,
            minWidth: "320px",
          }}
        >
          <h1
            style={{
              fontSize: "58px",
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
            Tecnología, seguridad y especialistas para procedimientos
            ambulatorios de excelencia.
          </p>

          <button
            style={{
              background: "#F58245",
              color: "#fff",
              border: "none",
              padding: "18px 36px",
              borderRadius: "10px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Agendar Valoración
          </button>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "320px",
            textAlign: "center",
          }}
        >
          <Image
            src="/hero/hero.jpg"
            alt="Quirófanos Llanogrande"
            width={650}
            height={500}
            priority
            style={{
              width: "100%",
              maxWidth: "560px",
              height: "auto",
              borderRadius: "20px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    </section>
  );
}