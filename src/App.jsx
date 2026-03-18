import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

const accommodations = [
  {
    id: "apartman-s-jednom-spavacom-sobom",
    title: "Apartman s jednom spavaćom sobom",
    type: "Apartman",
    size: "16 m²",
    beds: "1 bračni krevet",
    guests: "2 gosta",
    highlight: "Balkon • čajna kuhinja • klima",
    details:
      "Ovaj apartman ima TV sa satelitskim programima, potpuno opremljenu čajnu kuhinju te kupaonicu s tušem i sušilom za kosu.",
    features: [
      "Balkon",
      "Klima-uređaj",
      "Čajna kuhinja",
      "Aparat za kavu",
      "TV ravnog ekrana",
      "Hladnjak",
    ],
    image: "/images/apartman-1/1.jpg",
    gallery: [
      "/images/apartman-1/1.jpg",
      "/images/apartman-1/2.jpg",
      "/images/apartman-1/3.jpg",
      "/images/apartman-1/4.jpg",
    ],
  },
  {
    id: "apartman-s-pogledom-na-more",
    title: "Apartman s pogledom na more",
    type: "Apartman",
    size: "35 m²",
    beds: "1 bračni krevet + 1 krevet za 1 osobu",
    guests: "3 gosta",
    highlight: "Terasa • pogled na more • klima",
    details:
      "Ovaj apartman ima namještenu terasu s pogledom na more, TV sa satelitskim programima, potpuno opremljenu čajnu kuhinju te kupaonicu s tušem i sušilom za kosu.",
    features: [
      "Pogled na more",
      "Terasa",
      "Balkon",
      "Klima-uređaj",
      "Prostor za sjedenje",
      "Čajna kuhinja",
    ],
    image: "/images/apartman-more/1.jpg",
    gallery: [
      "/images/apartman-more/1.jpg",
      "/images/apartman-more/2.jpg",
      "/images/apartman-more/3.jpg",
      "/images/apartman-more/4.jpg",
      "/images/apartman-more/5.jpg",
      "/images/apartman-more/6.jpg",
      "/images/apartman-more/7.jpg",
      "/images/apartman-more/8.jpg",
    ],
  },
  {
    id: "studio-s-balkonom",
    title: "Studio s balkonom",
    type: "Studio",
    size: "16 m²",
    beds: "1 bračni krevet",
    guests: "2 gosta",
    highlight: "Balkon • pogled na vrt • čajna kuhinja",
    details:
      "Ovaj studio s namještenim balkonom ima TV sa satelitskim programima, potpuno opremljenu čajnu kuhinju te kupaonicu s tušem i sušilom za kosu.",
    features: [
      "Balkon",
      "Pogled na vrt",
      "Klima-uređaj",
      "Čajna kuhinja",
      "Aparat za kavu",
      "TV ravnog ekrana",
    ],
    image: "/images/studio-balkon/1.jpg",
    gallery: [
      "/images/studio-balkon/1.jpg",
      "/images/studio-balkon/2.jpg",
      "/images/studio-balkon/3.jpg",
      "/images/studio-balkon/4.jpg",
      "/images/studio-balkon/5.jpg",
      "/images/studio-balkon/6.jpg",
      "/images/studio-balkon/7.jpg",
    ],
  },
  {
    id: "studio-apartman-s-pogledom-na-more",
    title: "Studio apartman s pogledom na more",
    type: "Studio",
    size: "25 m²",
    beds: "1 bračni krevet",
    guests: "2 gosta",
    highlight: "Terasa • pogled na more • klima",
    details:
      "Ovaj klimatizirani studio uključuje TV sa satelitskim programima, vlastitu kupaonicu te terasu s pogledom na more.",
    features: [
      "Pogled na more",
      "Terasa",
      "Balkon",
      "Klima-uređaj",
      "TV ravnog ekrana",
      "Hladnjak",
    ],
    image: "/images/studio-more/1.jpg",
    gallery: [
      "/images/studio-more/1.jpg",
      "/images/studio-more/2.jpg",
      "/images/studio-more/3.jpg",
      "/images/studio-more/4.jpg",
      "/images/studio-more/5.jpg",
      "/images/studio-more/6.jpg",
      "/images/studio-more/7.jpg",
      "/images/studio-more/8.jpg",
      "/images/studio-more/9.jpg",
    ],
  },
  {
    id: "soba-s-dva-odvojena-kreveta-1",
    title: "Soba s dva odvojena kreveta 1",
    type: "Soba",
    size: "12 m²",
    beds: "2 kreveta za 1 osobu",
    guests: "2 gosta",
    highlight: "Privatna kupaonica • klima • TV",
    details:
      "Ova soba ima TV sa satelitskim programima te kupaonicu s tušem i sušilom za kosu.",
    features: [
      "Privatna kupaonica",
      "Klima-uređaj",
      "TV ravnog ekrana",
      "Satelitski programi",
      "Hladnjak",
      "Posteljina",
    ],
    image: "/images/twin-1/1.jpg",
    gallery: [
      "/images/twin-1/1.jpg",
      "/images/twin-1/2.jpg",
      "/images/twin-1/3.jpg",
      
    ],
  },
  {
    id: "soba-s-dva-odvojena-kreveta-2",
    title: "Soba s dva odvojena kreveta 2",
    type: "Soba",
    size: "12 m²",
    beds: "2 kreveta za 1 osobu",
    guests: "2 gosta",
    highlight: "Privatna kupaonica • klima • TV",
    details:
      "Ova twin soba ima vlastitu kupaonicu i klima-uređaj. Jedinica sadrži 2 odvojena kreveta.",
    features: [
      "Privatna kupaonica",
      "Klima-uređaj",
      "TV ravnog ekrana",
      "Hladnjak",
      "Ručnici",
      "Zabranjeno pušenje",
    ],
    image: "/images/twin-2/1.jpg",
    gallery: [
      "/images/twin-2/1.jpg",
      "/images/twin-2/2.jpg",
      "/images/twin-2/3.jpg",
    ],
  },
  {
    id: "trokrevetna-soba-s-vlastitom-kupaonicom",
    title: "Trokrevetna soba s vlastitom kupaonicom",
    type: "Soba",
    size: "35 m²",
    beds: "3 kreveta na kat",
    guests: "3 gosta",
    highlight: "Prizemlje • privatna kupaonica • klima",
    details:
      "Ova trokrevetna soba ima vlastitu kupaonicu i klima-uređaj. Cijela jedinica nalazi se u prizemlju.",
    features: [
      "Privatna kupaonica",
      "Klima-uređaj",
      "Hladnjak",
      "Prizemlje",
      "Ručnici",
      "Zabranjeno pušenje",
    ],
    image: "/images/triple/1.jpg",
    gallery: [
      "/images/triple/1.jpg",
      "/images/triple/2.jpg",
      "/images/triple/3.jpg",
      "/images/triple/4.jpg",
      "/images/triple/5.jpg",
      "/images/triple/6.jpg",
      "/images/triple/7.jpg",
    ],
  },
];

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Guest House Sandra & Konoba Lilly</div>
      <div className="navbar-links">
        <Link to="/">Početna</Link>
        <Link to="/smjestaj">Smještaj</Link>
        <Link to="/jelovnik">Jelovnik</Link>
        <Link to="/kontakt">Kontakt</Link>
      </div>
    </nav>
  );
}

function AccommodationCard({ item }) {
  return (
    <Link className="accommodation-card" to={`/smjestaj/${item.id}`}>
      
      <div className="accommodation-image">
        <img src={item.image} alt={item.title} />
        <div className="accommodation-title">
          {item.title}
        </div>
      </div>

      <div className="accommodation-info">
        <p><strong>{item.size}</strong> • {item.guests}</p>
        <p>{item.beds}</p>
        <p>{item.highlight}</p>
      </div>

    </Link>
  );
}

function Home() {
  return (
    <>
      <header className="hero">
        <img className="hero-bg-image" src="/images/hero.jpg" alt="Guest House Sandra & Konoba Lilly" />

        <div className="hero-overlay">
          <h1 className="hero-title">
            Guest House Sandra & Konoba Lilly
          </h1>
          <p className="hero-subtitle">
            Tisno, Hrvatska • Smještaj & domaća kuhinja
          </p>

          <div className="hero-buttons">
            <Link className="btn btn-primary" to="/smjestaj">
              Pogledaj smještaj
            </Link>
            <Link className="btn btn-secondary" to="/jelovnik">
              Pogledaj konobu
            </Link>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <h2 className="section-title">O nama</h2>
          <p className="section-text">
            Guest House Sandra & Konoba Lilly nalaze se u Tisnom, idealnom mjestu
            za ljetni odmor, istraživanje obale i uživanje u domaćoj kuhinji.
            U ponudi su apartmani, studiji i sobe za različite potrebe gostiju.
          </p>
        </div>
      </section>

      <section className="section" id="smjestaj-preview">
        <div className="container">
          <h2 className="section-title">Smještaj</h2>
          <p className="section-text">
            U ponudi je 7 smještajnih jedinica: apartmani, studiji i sobe s
            pažljivo uređenim interijerom i osnovnim sadržajima za ugodan boravak.
          </p>

          <div className="cards">
            {accommodations.slice(0, 6).map((item) => (
              <AccommodationCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="konoba-preview">
        <div className="container">
          <h2 className="section-title">Konoba Lilly</h2>
          <p className="section-text">
            U konobi vas očekuju domaća jela, mediteranski okusi i opuštena
            atmosfera idealna za ručak ili večeru nakon dana na moru.
          </p>

          <div className="menu-grid">
            <div className="menu-box">
              <h3>Istaknuta jela</h3>
              <ul>
                <li>Riba na žaru</li>
                <li>Lignje</li>
                <li>Pašticada</li>
                <li>Salata od hobotnice</li>
              </ul>
            </div>

            <div className="menu-box">
              <h3>Zašto gosti vole Lilly</h3>
              <ul>
                <li>Blizina mora</li>
                <li>Domaća kuhinja</li>
                <li>Mirna atmosfera</li>
                <li>Smještaj i konoba na jednom mjestu</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AccommodationPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Smještaj</h1>
        <p className="section-text">
          Pogledajte sve dostupne jedinice u objektu Guest House Sandra.
        </p>

        <div className="cards">
          {accommodations.map((item) => (
            <AccommodationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AccommodationDetails() {
  const { id } = useParams();
  const item = accommodations.find((unit) => unit.id === id);

  if (!item) {
    return (
      <section className="section">
        <div className="container">
          <h1 className="section-title">Smještaj nije pronađen</h1>
          <Link className="details-link" to="/smjestaj">
            Natrag na smještaj
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <Link className="back-link" to="/smjestaj">
          ← Natrag na smještaj
        </Link>

        <h1 className="section-title">{item.title}</h1>
        <p className="section-text">
          <strong>{item.size}</strong> • {item.guests} • {item.beds}
        </p>

        <div className="details-grid">
          <div className="details-main">
            <img className="details-main-image" src={item.image} alt={item.title} />
            <p className="details-description">{item.details}</p>

            <div className="features-box">
              <h3>Sadržaji</h3>
              <ul className="features-list">
                {item.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="details-side">
            <div className="contact-box">
              <p><strong>Vrsta:</strong> {item.type}</p>
              <p><strong>Veličina:</strong> {item.size}</p>
              <p><strong>Kapacitet:</strong> {item.guests}</p>
              <p><strong>Kreveti:</strong> {item.beds}</p>
              <p><strong>Izdvojeno:</strong> {item.highlight}</p>
            </div>
          </div>
        </div>

        <h2 className="section-title" style={{ marginTop: "48px" }}>
          Galerija
        </h2>
        <div className="gallery">
          {item.gallery.map((image, index) => (
            <img key={index} src={image} alt={`${item.title} ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Jelovnik</h1>
        <p className="section-text">
          Pogledajte ponudu Konobe Lilly u nastavku ili otvorite jelovnik u novom prozoru.
        </p>

        <div style={{ marginBottom: "20px" }}>
          <a
            className="details-link"
            href="/images/jelovnik/menu.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Otvori jelovnik u novom prozoru
          </a>
        </div>

        <div className="menu-pdf-wrapper">
          <iframe
            src="/images/jelovnik/menu.pdf"
            title="Jelovnik Konobe Lilly"
            width="100%"
            height="950"
            style={{
              border: "none",
              borderRadius: "18px",
              background: "white",
            }}
          ></iframe>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Kontakt</h1>
        <p className="section-text">
          Za upite o smještaju, dostupnosti i rezervacijama slobodno nam se javite.
        </p>

        <div className="contact-layout">
          <div className="contact-box">
            <p><strong>Naziv:</strong> Guest House Sandra & Konoba Lilly</p>
            <p><strong>Adresa:</strong> Stjepana Radića 73, 22240 Tisno, Hrvatska</p>
            <p><strong>Email:</strong> apartments.sandra@outlook.com</p>
            <p><strong>Email konobe:</strong> konoba.lilly@outlook.com</p>
            <p><strong>Mobitel:</strong> 098 926 0859</p>

            <div style={{ height: "12px" }} />

            <a
              className="details-link"
              href="https://www.booking.com/hotel/hr/apartments-sandra-tisno.hr.html?aid=311984&label=apartments-sandra-tisno-kPi_BZp0HLvnJx9OGdUYPwS260795858066%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-52288468563%3Alp9197762%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YTQUGSsRwx9_3qo3uPTHyoo&sid=d969242c6f734c1725761c11b9c13752&dest_id=-98226&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1773231399&srpvid=86ed564e44b2001a&type=total&ucfs=1&"
              target="_blank"
              rel="noreferrer"
              style={{ marginRight: "12px" }}
            >
              Booking
            </a>

            <a
              className="details-link"
              href="https://www.instagram.com/konoba_lilly/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>

          <div className="contact-box">
            <iframe
              title="Lokacija Guest House Sandra & Konoba Lilly"
              src="https://www.google.com/maps?q=Stjepana%20Radi%C4%87a%2073,%2022240%20Tisno,%20Hrvatska&z=16&output=embed"
              width="100%"
              height="320"
              style={{ border: 0, borderRadius: "18px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter basename="/galic">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/smjestaj" element={<AccommodationPage />} />
        <Route path="/smjestaj/:id" element={<AccommodationDetails />} />
        <Route path="/jelovnik" element={<MenuPage />} />
        <Route path="/kontakt" element={<ContactPage />} />
      </Routes>

      <footer className="footer">
  © 2026 Guest House Sandra & Konoba Lilly • Stjepana Radića 73, Tisno
</footer>
    </BrowserRouter>
  );
}

export default App;