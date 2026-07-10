export default function Doctors() {
  const doctors = [
    {
      name: "Dr. Gustavo Adolfo Bacca",
      specialty: "Ortopedia y Cirugía de Pie y Tobillo",
    },
    {
      name: "Equipo de Especialistas",
      specialty: "Cirugía Ambulatoria Multidisciplinaria",
    },
    {
      name: "Anestesiología",
      specialty: "Seguridad y Manejo Integral del Paciente",
    },
  ];

  return (
    <section
      style={{
        padding: "90px 20px",
        background: "#eef6fc",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            color: "#0B4F8C",
            marginBottom: "20px",
          }}
        >
          Nuestro Equipo Médico
        </h2>

        <p
          style={{
            color: "#666",
            fontSize: "20px",
            marginBottom: "60px",
          }}
        >
          Profesionales altamente calificados comprometidos con la excelencia
          médica y la seguridad del paciente.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "30px",
          }}
        >
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              style={{
                background: "white",
                borderRadius: "18px",
                padding: "35px",
                boxShadow: "0 10px 25px rgba(0,0,0,.08)",
              }}
            >
              <div
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: "#0B4F8C",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 25px",
                  fontSize: "50px",
                }}
              >
                👨‍⚕️
              </div>

              <h3
                style={{
                  color: "#0B4F8C",
                }}
              >
                {doctor.name}
              </h3>

              <p
                style={{
                  color: "#666",
                  marginTop: "10px",
                }}
              >
                {doctor.specialty}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}