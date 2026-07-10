import SpecialtyCard from "./SpecialtyCard";

export default function Specialties() {
  const specialties = [
    {
      image: "/hero/especialidades/ortopedia.jpg",
      title: "Ortopedia",
      description:
        "Cirugía de pie, tobillo, rodilla, cadera y hombro realizada por especialistas altamente calificados.",
    },

    {
      image: "/hero/especialidades/ginecologia.jpg",
      title: "Ginecología",
      description:
        "Cirugía ginecológica ambulatoria con protocolos internacionales de seguridad.",
    },
  ];

  return (
    <section
      style={{
        background: "#F8FAFC",
        padding: "100px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1250px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "46px",
            color: "#0B4F8C",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          Nuestras Especialidades
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            fontSize: "20px",
            maxWidth: "800px",
            margin: "0 auto 70px",
            lineHeight: 1.8,
          }}
        >
          Contamos con especialistas altamente calificados y tecnología de
          última generación para ofrecer procedimientos seguros, eficientes y
          con los más altos estándares de calidad.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
            gap: "35px",
          }}
        >
          {specialties.map((specialty) => (
            <SpecialtyCard
              key={specialty.title}
              image={specialty.image}
              title={specialty.title}
              description={specialty.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}