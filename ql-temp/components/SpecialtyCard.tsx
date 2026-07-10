import Image from "next/image";

interface SpecialtyCardProps {
  image: string;
  title: string;
  description: string;
}

export default function SpecialtyCard({
  image,
  title,
  description,
}: SpecialtyCardProps) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 12px 30px rgba(0,0,0,.08)",
        transition: "0.3s",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "240px",
        }}
      >
        <Image
          src={image}
          alt={title}
          fill
          style={{
            objectFit: "cover",
          }}
        />
      </div>

      <div
        style={{
          padding: "28px",
        }}
      >
        <h3
          style={{
            color: "#1E1B4B",
            fontSize: "30px",
            marginBottom: "18px",
          }}
        >
          {title}
        </h3>

        <p
          style={{
            color: "#555",
            lineHeight: 1.6,
            fontSize: "18px",
            marginBottom: "25px",
          }}
        >
          {description}
        </p>

        <span
          style={{
            color: "#F58245",
            fontWeight: "bold",
            fontSize: "17px",
          }}
        >
          Ver especialidad →
        </span>
      </div>
    </div>
  );
}