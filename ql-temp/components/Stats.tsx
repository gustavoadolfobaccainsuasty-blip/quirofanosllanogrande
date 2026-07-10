export default function Stats() {
  const stats = [
    {
      value: "15.000+",
      label: "Pacientes atendidos",
    },
    {
      value: "12",
      label: "Quirófanos",
    },
    {
      value: "80+",
      label: "Especialistas",
    },
    {
      value: "20+",
      label: "Años de experiencia",
    },
  ];

  return (
    <section
      style={{
        background: "#ffffff",
        padding: "70px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
          gap: "30px",
          textAlign: "center",
        }}
      >
        {stats.map((item) => (
          <div
            key={item.label}
            style={{
              padding: "30px",
              borderRadius: "18px",
              background: "#F8FAFC",
              boxShadow: "0 10px 25px rgba(0,0,0,.05)",
            }}
          >
            <h2
              style={{
                color: "#1E1B4B",
                fontSize: "42px",
                marginBottom: "10px",
              }}
            >
              {item.value}
            </h2>

            <p
              style={{
                color: "#555",
                fontSize: "18px",
              }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}