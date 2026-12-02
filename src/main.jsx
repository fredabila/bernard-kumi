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
        <span>Kumi-Boateng Bernard</span>
      </a>
      <nav aria-label="Primary">
        {["Profile", "Research", "Career"].map((name) => (
          <a key={name} href={"#" + name.toLowerCase()}>
            {name}
          </a>
        ))}
      </nav>
      <a className="external" href={universityProfile}>
        UMaT profile <ArrowUpRight size={14} />
      </a>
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
  const [paused, setPaused] = React.useState(false);
  return (
    <section className="hero" data-paused={paused} aria-labelledby="name">
      <div className="kicker">
        <i /> Professor of Geomatic Engineering
      </div>
      <h1 id="name">
        Bernard <em>Kumi-Boateng</em>
      </h1>
      <p className="location">
        <MapPin size={14} /> University of Mines and Technology · Tarkwa, Ghana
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
        <button
          className="motion-toggle"
          type="button"
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Resume motion" : "Pause motion"}
        </button>
      </div>
      <a className="explore" href="#profile">
        <ArrowDown size={14} /> Explore his profile
      </a>
    </section>
  );
}
function Research() {
  return (
    <section className="content bio research" id="research">
      <div>
        <small>Research</small>
        <h2>Geospatial science in practice</h2>
      </div>
      <Accordion.Root type="single" collapsible defaultValue={topics[0][0]}>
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
