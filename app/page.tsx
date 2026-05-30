export default function Home() {
  return (
    <>
      {/* TYDELIG TEST-MERKING */}
      <div
        style={{
          backgroundColor: "#8C9A7B",
          color: "white",
          textAlign: "center",
          padding: "8px 0",
          fontSize: "14px",
          letterSpacing: "1px"
        }}
      >
        TESTVERSJON – vises kun på localhost
      </div>

      {/* HEADER MED LOGO */}
      <header
        style={{
          textAlign: "center",
          padding: "20px 0",
          backgroundColor: "#F7F3EE"
        }}
      >
        <img
          src="/logo.png"
          alt="Anita & Åshild"
          style={{ width: "180px", height: "auto" }}
        />
      </header>

      {/* HOVEDINNHOLD – ORIGINAL LAYOUT + VARME FARGER */}
      <main style={{ backgroundColor: "#F7F3EE", padding: "40px 20px" }}>
        <section style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ color: "#3A2E2A", fontSize: "42px", marginBottom: "10px" }}>
            Familieterapi & PREP kommunikasjonskurs
          </h1>

          <h2 style={{ color: "#5A4A45", fontSize: "24px", marginBottom: "20px" }}>
            Anita & Åshild
          </h2>

          <p style={{ color: "#6B5C55", fontSize: "18px", lineHeight: "1.6" }}>
            PREP-kurs for par som ønsker tryggere kommunikasjon, nærhet og bedre
            forståelse i hverdagen.
          </p>

          <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
            <a
              href="#kurs"
              style={{
                backgroundColor: "#8C9A7B", // den eksakte grønne fra live-siden
                color: "white",
                padding: "12px 24px",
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
                padding: "10px 22px",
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
    </>
  );
}
