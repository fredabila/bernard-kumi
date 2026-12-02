import React from "react";
import { createRoot } from "react-dom/client";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowDown,
  ArrowUpRight,
  University,
  GraduationCap,
  Compass,
  Plus,
  MapPin,
  Menu,
} from "lucide-react";
import "@fontsource-variable/geist/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import { Biography, Career, Footer } from "./Profile";

const universityProfile =
  "https://umat.edu.gh/media-press/news/brief-profile-of-prof-bernard-kumi-boateng";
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
    "Cadastral mapping, land access and compensation studies for mining and infrastructure projects.",
  ],
  [
    "Environment & resources",
    "Earth observation, environmental assessment and urban mining, including research on electronic waste.",
  ],
  [
    "Community development",
    "Resettlement planning and socio-economic baseline studies that document how projects affect communities.",
  ],
];
const sections = ["Profile", "Research", "Career"];
function MobileMenu() {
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
      className="mobile-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          menu.current.open = false;
          menu.current.querySelector("summary").focus();
        }
      }}
    >
      <summary>
        <Menu size={17} aria-hidden="true" /> Menu
      </summary>
      <nav
        aria-label="Mobile navigation"
        onClick={() => {
          menu.current.open = false;
        }}
      >
        {sections.map((name) => (
          <a key={name} href={"#" + name.toLowerCase()}>
            {name}
          </a>
        ))}
        <a href={universityProfile}>
          UMaT profile <ArrowUpRight size={15} />
        </a>
      </nav>
    </details>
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
      <nav aria-label="Primary">
        {sections.map((name) => (
          <a key={name} href={"#" + name.toLowerCase()}>
            {name}
          </a>
        ))}
      </nav>
      <a className="external" href={universityProfile}>
        UMaT profile <ArrowUpRight size={14} />
      </a>
      <MobileMenu />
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
const academicMilestones = [
  ["2007", "Lecturer"],
  ["2011", "Senior Lecturer"],
  ["2016", "Associate Professor"],
  ["2020", "Professor"],
];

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
        <div className="survey-field" aria-hidden="true">
          <div className="rings" />
          <div className="survey-sweep" />
        </div>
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
      <div className="career-track">
        <ol aria-label="Academic career milestones">
          {academicMilestones.map(([year, role], index) => (
            <li key={year} style={{ "--phase": index * 4 + "s" }}>
              <time>{year}</time>
              <span>{role}</span>
            </li>
          ))}
        </ol>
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
  const plate =
    researchPlates[topics.findIndex(([title]) => title === selected)];
  return (
    <section className="content bio research" id="research">
      <div>
        <small>Research</small>
        <h2>
          Geospatial science <em>in practice</em>
        </h2>
        <figure className={"field-plate " + plate.kind}>
          <div className="field-drawing" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <figcaption>
            <Compass size={15} />
            {plate.caption}
          </figcaption>
        </figure>
      </div>
      <Accordion.Root
        type="single"
        value={selected}
        onValueChange={setSelected}
      >
        {topics.map(([title, body]) => (
          <Accordion.Item key={title} value={title} className="topic">
            <Accordion.Header asChild>
              <h3>
                <Accordion.Trigger>
                  {title}
                  <Plus size={19} />
                </Accordion.Trigger>
              </h3>
            </Accordion.Header>
            <Accordion.Content>
              <p>{body}</p>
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
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
