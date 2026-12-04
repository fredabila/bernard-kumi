import React from "react";
import { createRoot } from "react-dom/client";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowDown,
  Layers,
  Map,
  Compass,
  Plus,
  X,
  MapPin,
  Menu,
} from "lucide-react";
import "@fontsource-variable/geist/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import ResearchArt from "./ResearchArt";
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
const topics = [
  [
    "Land & surveying",
    "Cadastral surveys establish where land boundaries lie. Combined with mapping and compensation studies, they help project teams understand which parcels and land interests a proposed development affects.",
  ],
  [
    "Environmental assessment",
    "Geospatial mapping and environmental assessments document conditions around a project site. His work covers mining landscapes, land-use change and electronic waste.",
  ],
  [
    "Resettlement & livelihoods",
    "Socio-economic baseline studies document how households use land and earn a living. This evidence informs compensation assessments and resettlement action plans.",
  ],
];
const contactEmail = "info@profkumiboateng.com";
const contactHref = "mailto:" + contactEmail;
const sections = ["Services", "Assignments", "Practice"];
function SectionMenu() {
  const menu = React.useRef(null);
  React.useEffect(() => {
    function closeOutside(event) {
      if (!menu.current.contains(event.target)) menu.current.open = false;
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  return (
    <details
      ref={menu}
      className="section-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          menu.current.open = false;
          menu.current.querySelector("summary").focus();
        }
      }}
    >
      <summary aria-label="Navigation menu">
        <span>Menu</span>
        <Menu size={18} aria-hidden="true" />
      </summary>
      <nav
        aria-label="Primary navigation"
        onClick={() => {
          menu.current.open = false;
        }}
      >
        {sections.map((name) => (
          <a key={name} href={"#" + name.toLowerCase()}>
            {name}
          </a>
        ))}
        <a href={contactHref}>Email enquiries</a>
      </nav>
    </details>
  );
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
          {sections.map((name) => (
            <a
              href={"#" + name.toLowerCase()}
              key={name}
              onClick={() => dialog.current.close()}
            >
              {name}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          ))}
          <a href={contactHref} onClick={() => dialog.current.close()}>Email enquiries</a>
        </nav>
      </dialog>
    </>
  );
}
function Header() {
  return (
    <header>
      <a className="brand" aria-label="Kumi-Boateng, back to top" href="#top">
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
      <SectionMenu />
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

function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="kicker">
        <i /> Geospatial consultancy
      </div>
      <h1 id="name">
        Bernard <em>Kumi-Boateng</em>
      </h1>
      <p className="location">
        Land, environment & livelihoods <span aria-hidden="true">/</span>{" "}
        <MapPin size={14} /> Tarkwa, Ghana
      </p>
      <div className="scene">
        <img
          className="portrait"
          src="/portrait.webp"
          width="1310"
          height="1201"
          alt="Professor Bernard Kumi-Boateng wearing a blue blazer"
        />
        {credentials.map((item) => (
          <CredentialCard key={item.label} {...item} />
        ))}
      </div>
      <a className="explore" href="#services">
        <ArrowDown size={14} /> Explore consulting services
      </a>
    </section>
  );
}
const researchPlates = [
  { kind: "parcels", caption: "Cadastral surveying" },
  { kind: "contours", caption: "Earth observation" },
  { kind: "settlement", caption: "Settlement planning" },
];
function Services() {
  const [selected, setSelected] = React.useState(topics[0][0]);
  return (
    <section className="content research" id="services">
      <small>Consulting services</small>
      <h2>
        Advice on land <em>and its use</em>
      </h2>
      <Accordion.Root
        className="research-gallery"
        type="single"
        collapsible
        value={selected}
        onValueChange={setSelected}
      >
        {topics.map(([title, body], index) => (
          <Accordion.Item key={title} value={title} className="topic">
            <Accordion.Header asChild>
              <h3>
                <Accordion.Trigger>
                  <ResearchArt kind={researchPlates[index].kind} />
                  <span className="research-label">
                    <span>{title}</span>
                    <Plus size={18} />
                  </span>
                </Accordion.Trigger>
              </h3>
            </Accordion.Header>
            <Accordion.Content>
              <p>{body}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
      <a className="service-enquiry" href={contactHref}>Discuss a project by email</a>
    </section>
  );
}
function App() {
  return (
    <>
      <a className="skip" href="#services">
        Skip to services
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Assignments />
        <Practice />
      </main>
      <Footer sections={sections} contactEmail={contactEmail} />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
