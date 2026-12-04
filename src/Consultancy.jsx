import React, { useRef, useState } from "react";
import { Compass, ScanLine, Users, Mail, Maximize2, X } from "lucide-react";

export const contactEmail = "info@profkumiboateng.com";
export const pages = ["Home", "About", "Services", "Gallery"];
const offline = location.protocol === "file:";
export const currentPage = offline
  ? new URLSearchParams(location.search).get("page") || "home"
  : location.pathname.split("/").filter(Boolean)[0] || "home";
export function pageLink(name) {
  const slug = name.toLowerCase();
  return offline ? "?page=" + slug : slug === "home" ? "/" : "/" + slug + "/";
}
export function Enquiry({ topic }) {
  const subject = topic
    ? "Project enquiry – " + topic
    : "Consultancy project enquiry";
  return (
    <a
      className="enquiry-button"
      href={
        "mailto:" + contactEmail + "?subject=" + encodeURIComponent(subject)
      }
    >
      <Mail size={17} aria-hidden="true" />
      {topic ? "Enquire about this service" : "Discuss your project"}
    </a>
  );
}
const photos = [
  {
    src: "/field/aerial-view-settlement.webp",
    title: "Settlement mapping",
    alt: "Aerial mosaic showing roofs, roads and the extent of a settlement",
  },
  {
    src: "/field/community-maps.webp",
    title: "Community mapping",
    alt: "Thematic map with a study boundary, legend and regional locator maps",
  },
  {
    src: "/field/engaging-the-community.webp",
    title: "Community consultation",
    alt: "A facilitator discussing a map with community members",
  },
  {
    src: "/field/exploration-team.webp",
    title: "Field reconnaissance",
    alt: "A field team carrying equipment in a wooded area",
  },
  {
    src: "/field/lab-technician.webp",
    title: "Laboratory work",
    alt: "A technician wearing gloves and operating laboratory equipment",
  },
  {
    src: "/field/community-engagement-field.webp",
    title: "Engagement in the field",
    alt: "A series of photographs from community meetings",
  },
];
const services = [
  {
    id: "surveying",
    name: "Land surveying",
    icon: Compass,
    photo: photos[0],
    text: "Establish which parcels and land interests a proposed development will affect.",
    detail:
      "Cadastral surveys and parcel mapping give project teams a common reference for discussing boundaries, land access and compensation.",
    methods: ["Cadastral surveying", "Parcel mapping", "Land access studies"],
  },
  {
    id: "environment",
    name: "Environmental assessment",
    icon: ScanLine,
    photo: photos[1],
    text: "Understand how a project could change the land and environment around it.",
    detail:
      "Site baselines and earth observation help identify changes in land use and assess environmental effects across mining and development sites.",
    methods: [
      "Baseline assessment",
      "Land-use change mapping",
      "Environmental impact studies",
    ],
  },
  {
    id: "resettlement",
    name: "Resettlement & livelihoods",
    icon: Users,
    photo: photos[2],
    text: "Plan for the households and livelihoods affected by changes in land access.",
    detail:
      "Community engagement and socio-economic surveys document how people live and work. This evidence informs compensation assessments and resettlement action plans.",
    methods: [
      "Household studies",
      "Compensation assessment",
      "Resettlement action planning",
    ],
  },
];
export function PageIntro({ label, title, children }) {
  return (
    <div className="page-intro">
      <small>{label}</small>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
export function Services({ full = false }) {
  return (
    <section id="services" className="offerings page-wrap">
      {full ? (
        <PageIntro
          label="Consultancy services"
          title={
            <>
              Land, environment <em>&amp; livelihoods</em>
            </>
          }
        >
          Specialist advice for organisations planning land acquisition,
          development and resettlement in Ghana.
        </PageIntro>
      ) : (
        <div className="section-intro">
          <div>
            <small>Consulting services</small>
            <h2>
              How I can <em>help</em>
            </h2>
          </div>
          <a className="text-link" href={pageLink("Services")}>
            View all services
          </a>
        </div>
      )}
      <div className={full ? "service-details" : "service-deck"}>
        {services.map(
          ({ id, name, photo, icon: Icon, text, detail, methods }) => (
            <article
              key={id}
              id={full ? id : undefined}
              className="service-entry"
            >
              <div className="service-photo">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <span>
                  <Icon aria-hidden="true" size={21} />
                </span>
              </div>
              <div className="service-copy">
                <h3>
                  {full ? (
                    name
                  ) : (
                    <a href={pageLink("Services") + "#" + id}>{name}</a>
                  )}
                </h3>
                <p>{text}</p>
                {full && (
                  <>
                    <p>{detail}</p>
                    <ul>
                      {methods.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                    <Enquiry topic={name} />
                  </>
                )}
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
export function Gallery() {
  const [selected, setSelected] = useState(photos[0]);
  const dialog = useRef(null);
  return (
    <section className="page-wrap">
      <PageIntro
        label="Gallery"
        title={
          <>
            A view from <em>the field</em>
          </>
        }
      >
        Maps, fieldwork and community engagement from the{" "}
        <a className="text-link" href="https://kofamabh.com/">
          Kofamabh collection
        </a>
        .
      </PageIntro>
      <div className="gallery-grid">
        {photos.map((photo) => (
          <figure key={photo.src}>
            <button
              type="button"
              aria-label={"Enlarge " + photo.title}
              onClick={() => {
                setSelected(photo);
                dialog.current.showModal();
              }}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <Maximize2 size={18} />
            </button>
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        className="photo-dialog"
        ref={dialog}
        aria-labelledby="photo-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          type="button"
          aria-label="Close photograph"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <img src={selected.src} alt={selected.alt} />
        <p id="photo-title">{selected.title}</p>
      </dialog>
    </section>
  );
}
export function ContactBand() {
  return (
    <aside className="project-band">
      <div>
        <small>Consultancy enquiries</small>
        <h2>
          Discuss your <em>project</em>
        </h2>
        <p>
          Share your project location, your timeline and the land or
          environmental question you need to resolve.
        </p>
      </div>
      <Enquiry />
    </aside>
  );
}
