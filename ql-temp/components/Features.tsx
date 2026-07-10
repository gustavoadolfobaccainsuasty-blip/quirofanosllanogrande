export default function Features() {
  const features = [
    {
      title: "Tecnología de Última Generación",
      description:
        "Equipos médicos modernos para ofrecer procedimientos seguros y precisos.",
      icon: "🏥",
    },
    {
      title: "Especialistas de Alto Nivel",
      description:
        "Cirujanos con amplia experiencia en diferentes especialidades médicas.",
      icon: "👨‍⚕️",
    },
    {
      title: "Seguridad del Paciente",
      description:
        "Protocolos internacionales para brindar máxima tranquilidad en cada procedimiento.",
      icon: "🛡️",
    },
    {
      title: "Turismo Médico",
      description:
        "Atención integral para pacientes nacionales e internacionales.",
      icon: "✈️",
    },
  ];

  return (
    <section
      style={{
        padding: "90px 20px",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            color: "#0B4F8C",
            marginBottom: "20px",
          }}
        >
          ¿Por qué elegir Quirófanos Llanogrande?
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            fontSize: "20px",
            marginBottom: "60px",
          }}
        >
          Nos enfocamos en ofrecer una experiencia quirúrgica segura, humana y
          con los más altos estándares de calidad.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "30px",
          }}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              style={{
                background: "#f8fbff",
                padding: "35px",
                borderRadius: "16px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,.08)",
              }}
            >
              <div
                style={{
                  fontSize: "50px",
                  marginBottom: "20px",
                }}
              >
                {feature.icon}
              </div>

              <h3
                style={{
                  color: "#0B4F8C",
                  marginBottom: "15px",
                }}
              >
                {feature.title}
              </h3>

              <p style={{ color: "#555" }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}