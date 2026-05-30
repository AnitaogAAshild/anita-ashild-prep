export default function AnitaAshildLandingPage() {
  return (
    <main className="min-h-screen bg-[#F6F4EF] text-[#5F6848] font-serif">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm mb-6 opacity-70">
              Familieterapi & PREP kommunikasjonskurs
            </p>

            <h1 className="text-5xl md:text-7xl leading-tight mb-8 font-light">
              Anita & Åshild
            </h1>

            <p className="text-lg md:text-xl leading-relaxed max-w-xl text-[#6E745C] mb-10 font-sans">
              PREP-kurs for par som ønsker tryggere kommunikasjon,
              nærhet og bedre forståelse i hverdagen.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#pamelding"
                className="bg-[#6E745C] text-white px-8 py-4 rounded-full text-sm tracking-wide hover:opacity-90 transition"
              >
                Meld dere på kurs
              </a>

              <a
                href="#om-oss"
                className="border border-[#6E745C] px-8 py-4 rounded-full text-sm tracking-wide hover:bg-[#ECE9E2] transition"
              >
                Les mer om oss
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-[#E7E4DC] shadow-xl">
              <img
                src="/placeholder-couple.jpg"
                alt="PREP samlivskurs"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-lg max-w-xs">
              <p className="text-sm uppercase tracking-[0.2em] mb-2 opacity-60">
                Samlivskurs
              </p>
              <p className="font-sans text-base leading-relaxed text-[#5D634E]">
                Et rolig og trygt rom for å styrke relasjonen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24 md:px-16 lg:px-24 bg-[#EFECE5]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="uppercase tracking-[0.25em] text-sm mb-6 opacity-60">
            PREP kommunikasjonskurs
          </p>

          <h2 className="text-4xl md:text-5xl leading-tight font-light mb-10">
            Verktøy for nærhet,
            <br />
            forståelse og trygg kommunikasjon.
          </h2>

          <p className="font-sans text-lg leading-relaxed text-[#6E745C] max-w-3xl mx-auto">
            PREP er et forskningsbasert kurs som gir par konkrete verktøy for
            kommunikasjon, konfliktforståelse og emosjonell nærhet. Kurset passer
            både for dere som ønsker å styrke relasjonen forebyggende, og for dere
            som opplever at kommunikasjonen har blitt vanskeligere over tid.
          </p>
        </div>
      </section>

      {/* OM OSS */}
      <section id="om-oss" className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div>
              <p className="uppercase tracking-[0.25em] text-sm mb-5 opacity-60">
                Hvem er vi
              </p>

              <h2 className="text-4xl md:text-5xl font-light mb-8">
                Anita & Åshild
              </h2>

              <div className="space-y-6 font-sans text-lg leading-relaxed text-[#667053]">
                <p>
                  Her kan dere senere legge inn en personlig introduksjon om hvem
                  dere er, hvordan dere jobber og hva som er viktig for dere i møte
                  med mennesker og par.
                </p>

                <p>
                  Denne seksjonen er laget slik at dere enkelt kan oppdatere både
                  tekst og bilder selv når nettsiden er live.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#F1EEE8] rounded-3xl p-8">
                <h3 className="text-2xl mb-4">Anita</h3>
                <p className="font-sans text-[#6A7058] leading-relaxed">
                  Placeholder-tekst for bio, erfaring og faglig bakgrunn.
                </p>
              </div>

              <div className="bg-[#F1EEE8] rounded-3xl p-8">
                <h3 className="text-2xl mb-4">Åshild</h3>
                <p className="font-sans text-[#6A7058] leading-relaxed">
                  Placeholder-tekst for bio, erfaring og faglig bakgrunn.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-[#E6E1D8]">
              <img
                src="/placeholder-anita.jpg"
                alt="Anita"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-[#E6E1D8] mt-14">
              <img
                src="/placeholder-ashild.jpg"
                alt="Åshild"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HVA VI TILBYR */}
      <section className="px-6 py-24 md:px-16 lg:px-24 bg-[#EFECE5]">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl mb-16">
            <p className="uppercase tracking-[0.25em] text-sm mb-5 opacity-60">
              Hva vi tilbyr
            </p>

            <h2 className="text-4xl md:text-5xl font-light mb-8">
              Kurs og samtaler
            </h2>

            <p className="font-sans text-lg leading-relaxed text-[#6A7058]">
              Denne seksjonen er bygget for at dere enkelt skal kunne legge til
              flere kurs og tilbud etter hvert.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[ 
              {
                title: 'PREP kommunikasjonskurs',
                text: 'Forskningsbasert kurs for par med fokus på kommunikasjon og trygghet i relasjonen.',
              },
              {
                title: 'Parsamtaler',
                text: 'Mulighet for individuelle samtaler eller oppfølging etter kurs.',
              },
              {
                title: 'Kommende kurs',
                text: 'Her kan dere senere legge inn nye kurs, workshops eller temakvelder.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#F8F6F1] rounded-[2rem] p-10 border border-[#E2DED3]"
              >
                <h3 className="text-2xl mb-5 leading-snug">{item.title}</h3>
                <p className="font-sans text-[#6C725B] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KURSDATOER */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.25em] text-sm mb-5 opacity-60">
              Kursdatoer
            </p>

            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Kommende PREP-kurs
            </h2>

            <p className="font-sans text-lg text-[#6B715A] max-w-2xl mx-auto">
              Denne delen kan enkelt oppdateres med nye datoer, steder og ledige
              plasser.
            </p>
          </div>

          <div className="space-y-6">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="bg-[#F4F1EA] rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              >
                <div>
                  <p className="uppercase tracking-[0.2em] text-sm opacity-60 mb-2">
                    PREP kurs
                  </p>
                  <h3 className="text-2xl mb-2">Dato kommer snart</h3>
                  <p className="font-sans text-[#6C725C]">
                    Sted • Tidspunkt • Pris
                  </p>
                </div>

                <button className="border border-[#6B715A] rounded-full px-6 py-3 hover:bg-[#E8E3D8] transition w-fit">
                  Reserver plass
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PÅMELDING */}
      <section
        id="pamelding"
        className="px-6 py-24 md:px-16 lg:px-24 bg-[#5E664B] text-white"
      >
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="uppercase tracking-[0.25em] text-sm mb-6 opacity-70">
              Påmelding
            </p>

            <h2 className="text-4xl md:text-5xl leading-tight font-light mb-8">
              Meld dere på
              <br />
              PREP-kurs
            </h2>

            <p className="font-sans text-lg leading-relaxed text-white/80 max-w-xl">
              Skjemaet kan senere kobles direkte til e-post, bookingløsning eller
              CRM-system dersom dere ønsker det.
            </p>
          </div>

          <form className="bg-white text-[#5F6848] rounded-[2rem] p-8 md:p-10 space-y-6 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm mb-2 font-sans">Navn</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-[#DAD5C8] px-4 py-3 bg-[#FAF9F6]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-sans">Partner</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-[#DAD5C8] px-4 py-3 bg-[#FAF9F6]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 font-sans">E-post</label>
              <input
                type="email"
                className="w-full rounded-xl border border-[#DAD5C8] px-4 py-3 bg-[#FAF9F6]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 font-sans">Telefon</label>
              <input
                type="text"
                className="w-full rounded-xl border border-[#DAD5C8] px-4 py-3 bg-[#FAF9F6]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 font-sans">Adresse</label>
              <input
                type="text"
                className="w-full rounded-xl border border-[#DAD5C8] px-4 py-3 bg-[#FAF9F6]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 font-sans">
                Kommentar / spørsmål
              </label>
              <textarea
                rows={5}
                className="w-full rounded-xl border border-[#DAD5C8] px-4 py-3 bg-[#FAF9F6]"
              />
            </div>

            <button
              type="submit"
              className="bg-[#5E664B] text-white px-8 py-4 rounded-full hover:opacity-90 transition w-full"
            >
              Send påmelding
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-16 md:px-16 lg:px-24 bg-[#F6F4EF]">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row justify-between gap-10 items-start">
          <div>
            <h3 className="text-3xl mb-4 font-light">Anita & Åshild</h3>
            <p className="font-sans text-[#6D745D] max-w-md leading-relaxed">
              Familieterapi og PREP kommunikasjonskurs for par.
            </p>
          </div>

          <div className="font-sans text-[#6D745D] space-y-2">
            <p>E-post: kontakt@nettside.no</p>
            <p>Telefon: +47 00 00 00 00</p>
            <p>Instagram / Facebook</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
