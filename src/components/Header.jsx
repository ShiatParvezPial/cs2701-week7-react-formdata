export default function Header({ img }) {
  // Provide fallback image & alt text if not passed
  const imageSrc = img?.src || "/SharingFood.jpg";
  const imageAlt = img?.alt || "Header image";

  return (
    <header style={{ width: "100%", padding: "20px" }}>
      <img
        src={imageSrc}
        alt={imageAlt}
        style={{
          width: "100%",
          height: "230px",
          objectFit: "cover",
          borderRadius: "20px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.15)",
        }}
      />
    </header>
  );
}
