import React from "react";
import { createRoot } from "react-dom/client";

import { Layers, Map, Compass, X, MapPin, Menu } from "lucide-react";
import "@fontsource-variable/geist/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import {
  pages,
  currentPage,
  pageLink,
  contactEmail,
  Enquiry,
  PageIntro,
  Services,
  Gallery,
  ContactBand,
} from "./Consultancy";
import { Practice, Assignments, Footer } from "./Profile";

const credentials = [
  {
    position: "appointment",
    label: "Professional practice",
    title: "Licensed surveyor",
    Icon: Map,
  },
  {
    position: "degree",
    label: "Field of work",
    title: "Land access & compensation",
    Icon: Layers,
  },
  {
    position: "fellow",
    label: "Fellow",
    title: "Ghana Institution of Surveyors",
    Icon: Compass,
  },
];
function PageLinks({ onClick }) {
  return pages.map((name) => (
    <a
      key={name}
      href={pageLink(name)}
      onClick={onClick}
      aria-current={name.toLowerCase() === currentPage ? "page" : undefined}
    >
      {name}
    </a>
  ));
}
function MobileDrawer() {
  const dialog = React.useRef(null);
  React.useEffect(() => {
    const desktop = matchMedia("(min-width: 761px)");
    const close = () => {
      if (desktop.matches) dialog.current.close();
    };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  return (
    <>
      <button
        type="button"
        className="drawer-trigger"
        aria-haspopup="dialog"
        aria-controls="site-drawer"
        onClick={() => dialog.current.showModal()}
      >
        Menu <Menu size={18} />
      </button>
      <dialog
        id="site-drawer"
        className="site-drawer"
        ref={dialog}
        aria-labelledby="drawer-title"
        onClick={(e) => {
          if (
            e.target === dialog.current &&
            e.clientX < dialog.current.getBoundingClientRect().left
          )
            dialog.current.close();
        }}
      >
        <div className="drawer-heading">
          <h2 id="drawer-title">Menu</h2>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => dialog.current.close()}
          >
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Mobile sections">
          <PageLinks onClick={() => dialog.current.close()} />
          <Enquiry />
        </nav>
      </dialog>
    </>
  );
}
function Header() {
  return (
    <header>
      <a
        className="brand"
        aria-label="Kumi-Boateng, home"
        href={pageLink("Home")}
      >
        <img
          className="brand-mark"
          src="/emblem.webp"
          alt=""
          width="34"
          height="44"
        />
        <span>
          Kumi-Boateng Bernard <small>Geospatial consultancy</small>
        </span>
      </a>
      <nav className="desktop-pages" aria-label="Main navigation">
        <PageLinks />
        <Enquiry />
      </nav>
      <MobileDrawer />
    </header>
  );
}
function CredentialCard({ position, label, title, detail, Icon }) {
  return (
    <div className={"card " + position}>
      <div className="icon">
        <Icon size={19} strokeWidth={1.5} />
      </div>
      <div>
        <small>{label}</small>
        <strong>{title}</strong>
        {detail && <span>{detail}</span>}
      </div>
    </div>
  );
}

function Portrait({ hero = false }) {
  const offline = location.protocol === "file:";
  return (
    <img
      className={hero ? "portrait" : undefined}
      src="/portrait.webp"
      srcSet={
        offline
          ? undefined
          : "/portrait-680.webp 680w, /portrait.webp 1310w, /portrait-4k.webp 3840w"
      }
      sizes={
        hero
          ? "(max-width: 760px) min(92vw, 440px), (max-width: 1050px) 50vw, 580px"
          : "(max-width: 760px) 90vw, 440px"
      }
      width="1310"
      height="1201"
      fetchPriority={hero ? "high" : "auto"}
      alt="Professor Bernard Kumi-Boateng wearing a blue blazer"
    />
  );
}
function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="kicker">
        <i /> Geospatial consultancy
      </div>
      <h1 id="name">
        Bernard <em>Kumi-Boateng</em>
      </h1>
      <div className="scene">
        <div className="hero-brief">
          <p className="hero-place">
            <MapPin size={15} aria-hidden="true" /> Tarkwa, Ghana
          </p>
          <p className="hero-statement">
            Advice on land, environment <em>&amp; livelihoods.</em>
          </p>
          <div className="hero-actions">
            <Enquiry />
            <a className="text-link" href={pageLink("Services")}>
              Explore services
            </a>
          </div>
        </div>
        <Portrait hero />
        {credentials.map((item) => (
          <CredentialCard key={item.label} {...item} />
        ))}
      </div>
    </section>
  );
}
function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        {currentPage === "home" && (
          <>
            <Hero />
            <Services />
            <Assignments />
            <Practice />
          </>
        )}
        {currentPage === "about" && (
          <>
            <section className="page-wrap about-intro">
              <PageIntro
                label="About the consultant"
                title={
                  <>
                    Professor Bernard <em>Kumi-Boateng</em>
                  </>
                }
              >
                A licensed surveyor based in Tarkwa, Ghana, advising on land
                access, environmental change and the livelihoods of affected
                communities.
              </PageIntro>
              <Portrait />
            </section>
            <Practice />
            <Assignments />
          </>
        )}
        {currentPage === "services" && <Services full />}
        {currentPage === "gallery" && <Gallery />}
        <ContactBand />
      </main>
      <Footer sections={pages} contactEmail={contactEmail} />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
