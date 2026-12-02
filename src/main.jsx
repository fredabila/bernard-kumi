import React from "react";
import { createRoot } from "react-dom/client";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowDown,
  University,
  GraduationCap,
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
import { Biography, Career, Footer } from "./Profile";

const credentials = [
  {
    position: "appointment",
    label: "Academic leadership",
    title: "4th Vice Chancellor",
    detail: "University of Mines and Technology",
    Icon: University,
  },
  {
    position: "degree",
    label: "Doctorate",
    title: "PhD in Geomatic Engineering",
    Icon: GraduationCap,
  },
  {
    position: "fellow",
    label: "Professional fellowship",
    title: "Ghana Institution of Surveyors",
    Icon: Compass,
  },
];
const topics = [
  [
    "Land & surveying",
    "How can surveyors use GPS positions with Ghana’s existing maps? In a 2020 paper, Kumi-Boateng and Yao Yevenyo Ziggah tested a method for converting satellite coordinates to the Ghana War Office 1926 reference system.",
    "Coordinate transformation study",
    "500",
  ],
  [
    "Environment & resources",
    "Kumi-Boateng and Eric Stemn used Landsat 8 imagery to identify 221 clusters of artisanal and small-scale mining sites in Tarkwa-Nsuaem. Their 2020 study examined how close those sites were to rivers, forest reserves and settlements to help prioritise reclamation.",
    "Tarkwa-Nsuaem mining study",
    "501",
  ],
  [
    "Community development",
    "His work includes resettlement planning and studies of how mining affects local livelihoods. A 2015 paper used geographic information systems to map non-monetary poverty across Ghana and identify communities facing several forms of deprivation.",
    "Ghana poverty mapping study",
    "33",
  ],
];
const sections = ["Profile", "Research", "Career"];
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
          Kumi-Boateng Bernard <small>Vice Chancellor · UMaT</small>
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
        <i /> Vice Chancellor · UMaT
      </div>
      <h1 id="name">
        Bernard <em>Kumi-Boateng</em>
      </h1>
      <p className="location">
        Professor of Geomatic Engineering <span aria-hidden="true">/</span>{" "}
        <MapPin size={14} /> Tarkwa, Ghana
      </p>
      <div className="scene">
        <img
          className="portrait"
          src="/portrait.webp"
          width="516"
          height="600"
          alt="Professor Bernard Kumi-Boateng in academic regalia"
        />
        {credentials.map((item) => (
          <CredentialCard key={item.label} {...item} />
        ))}
      </div>
      <a className="explore" href="#profile">
        <ArrowDown size={14} /> Explore his profile
      </a>
    </section>
  );
}
const researchPlates = [
  { kind: "parcels", caption: "Cadastral surveying" },
  { kind: "contours", caption: "Earth observation" },
  { kind: "settlement", caption: "Settlement planning" },
];
function Research() {
  const [selected, setSelected] = React.useState(topics[0][0]);
  return (
    <section className="content research" id="research">
      <small>Research</small>
      <h2>
        Geospatial science <em>in practice</em>
      </h2>
      <Accordion.Root
        className="research-gallery"
        type="single"
        collapsible
        value={selected}
        onValueChange={setSelected}
      >
        {topics.map(([title, body, study, articleId], index) => (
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
              <a
                className="study-link"
                href={
                  "https://journals.umat.edu.gh/index.php/gmj/article/view/" +
                  articleId
                }
              >
                {study} ↗
              </a>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
function App() {
  return (
    <>
      <a className="skip" href="#profile">
        Skip to profile
      </a>
      <Header />
      <main>
        <Hero />
        <Biography />
        <Research />
        <Career />
      </main>
      <Footer sections={sections} />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
