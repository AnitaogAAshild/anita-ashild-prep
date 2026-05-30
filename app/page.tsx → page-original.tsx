export default function Home() {
  return (
    <main
      style={{
        fontFamily: "sans-serif",
        backgroundColor: "#F7F3EE", // varm beige
        minHeight: "100vh",
        padding: "60px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <section
        style={{
          maxWidth: "800px",
          textAlign: "center",
          backgroundColor: "#FFFFFF",
          padding: "50px",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "20px",
            color: "#3A2E2A" // varm brun
          }}
        >
          Anita & Åshild
        </h1>

        <h2
          style={{
            fontSize: "28px",
            marginBottom: "20px",
            color: "#5A4A45"
          }}
        >
          Familieterapi & PREP kommunikasjonskurs
        </h2>

        <p
          style={{
            fontSize: "20px",
            lineHeight: "1.6",
            color: "#6B5C55",
            marginBottom: "40px"
          }}
        >
          Vi skaper et trygt, varmt og profesjonelt rom for par og familier som
          ønsker bedre kommunikasjon, sterkere relasjoner og mer forståelse.
        </p>

        <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
          <a
            href="#kurs"
            style={{
              backgroundColor: "#8C9A7B", // naturlig grønn
              color: "white",
              padding: "14px 28px",
              borderRadius: "8px",
              textDecoration: "none",
              fontSize: "18px"
            }}
          >
            Meld dere på kurs
          </a>

          <a
            href="#om-oss"
            style={{
              border: "2px solid #8C9A7B",
              color: "#8C9A7B",
              padding: "12px 26px",
              borderRadius: "8px",
              textDecoration: "none",
              fontSize: "18px"
            }}
          >
            Les mer om oss
          </a>
        </div>
      </section>
    </main>
  );
}


