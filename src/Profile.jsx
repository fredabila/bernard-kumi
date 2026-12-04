import React from "react";
import { pageLink } from "./Consultancy";
export function Assignments() {
  return (
    <section className="content career-section" id="assignments">
      <small>Selected experience</small>
      <h2>
        Consultancy <em>assignments</em>
      </h2>
      <div className="career-entries">
        <article>
          <h3>Mining land access</h3>
          <p>
            Professor Kumi-Boateng’s assignments include cadastral and
            resettlement projects for AngloGold Ashanti and Atlantic Lithium.
            This work brings land boundaries and the needs of affected
            communities into the same planning process.
          </p>
        </article>
        <article>
          <h3>Baseline and compensation studies</h3>
          <p>
            His project work includes socio-economic baseline studies and
            assessments of environmental effects and compensation. A baseline
            gives project teams a record of local conditions against which later
            changes can be assessed.
          </p>
        </article>
        <article>
          <h3>Technical skills development</h3>
          <p>
            He has contributed to competency-based curricula for Ghana’s
            technical and vocational education and training initiatives,
            translating the tasks people perform at work into skills that can be
            taught and assessed.
          </p>
        </article>
      </div>
    </section>
  );
}
export function Practice() {
  return (
    <section className="content bio practice-profile" id="practice">
      <div>
        <small>Professional practice</small>
        <h2>
          Geomatic engineering <em>in the field</em>
        </h2>
      </div>
      <div className="profile-story">
        <p>
          Based in Tarkwa, Ghana, Professor Bernard Kumi-Boateng is a licensed
          surveyor and Fellow of the Ghana Institution of Surveyors. He applies
          geospatial evidence to decisions about land access, environmental
          management and resettlement.
        </p>
        <p>
          His consultancy and research have supported Ghana’s Ministry of Lands
          and Natural Resources, GIZ, Fairphone and Pure Earth. Alongside this
          work, he serves as Vice Chancellor of UMaT.
        </p>
      </div>
    </section>
  );
}
export function Footer({ sections, contactEmail }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <img src="/emblem.webp" alt="" width="48" height="62" />
          <div>
            <p>Geospatial consultancy</p>
            <strong>
              Professor Bernard <em>Kumi-Boateng</em>
            </strong>
            <a href={"mailto:" + contactEmail}>{contactEmail}</a>
          </div>
        </div>
        <nav aria-label="Footer navigation">
          {sections.map((name) => (
            <a key={name} href={pageLink(name)}>
              {name}
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-base">
        <p>
          Land, environment & livelihoods <span>· Tarkwa, Ghana</span>
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
