import SpecialtyCard from "./SpecialtyCard";

export default function Specialties() {
  const specialties = [
    {
      image: "/clinic/specialties/ortopedia.jpg",
      title: "Ortopedia",
      description:
        "Cirugía de pie, tobillo, rodilla, cadera y hombro.",
    },
    {
      image: "/clinic/specialties/otorrino.jpg",
      title: "Otorrinolaringología",
      description:
        "Cirugía funcional y reconstructiva de oído, nariz y garganta.",
    },
    {
      image: "/clinic/specialties/ginecologia.jpg",
      title: "Ginecología",
      description:
        "Cirugía ginecológica ambulatoria de alta calidad.",
    },
    {
      image: "/clinic/specialties/cirugia-general.jpg",
      title: "Cirugía General",
      description:
        "Procedimientos laparoscópicos y mínimamente invasivos.",
    },
    {
      image: "/clinic/specialties/cirugia-plastica.jpg",
      title: "Cirugía Plástica",
      description:
        "Cirugía estética y reconstructiva.",
    },
    {
      image: "/clinic/specialties/maxilofacial.jpg",
      title: "Cirugía Maxilofacial",
      description:
        "Tratamientos quirúrgicos faciales de alta precisión.",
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
            color: "#1E1B4B",
            marginBottom: "20px",
          }}
        >
          Nuestras Especialidades
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#555",
            fontSize: "20px",
            maxWidth: "800px",
            margin: "0 auto 70px",
            lineHeight: 1.8,
          }}
        >
          Contamos con especialistas altamente calificados y tecnología de
          última generación para ofrecer procedimientos seguros y resultados
          de excelencia.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(330px,1fr))",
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