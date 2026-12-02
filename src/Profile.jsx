import React from "react";
export function Biography() {
  return (
    <section className="bio content" id="profile">
      <div>
        <small>Leadership profile</small>
        <h2>
          From Tarkwa’s School of Mines to <em>Vice Chancellor.</em>
        </h2>
      </div>
      <div className="profile-story">
        <p>
          Professor Kumi-Boateng is the first alumnus to lead UMaT. His work
          connects the tools of geomatic engineering with the decisions people
          make about land, mining and community development.
        </p>
        <p>
          After studying geomatic engineering in Tarkwa, he earned master’s
          degrees in geo-information science and earth observation in the
          Netherlands and environmental systems and analysis at KNUST. He
          returned to UMaT for his doctorate.
        </p>
      </div>
    </section>
  );
}
export function Career() {
  return (
    <section className="content career-section" id="career">
      <small>Career</small>
      <h2>
        University leadership <em>&amp; service</em>
      </h2>
      <div className="career-entries">
        <article>
          <h3>From faculty dean to Vice Chancellor</h3>
          <p>
            Professor Kumi-Boateng was Dean of the Faculty of Geosciences and
            Environmental Studies when UMaT’s Council appointed him Vice
            Chancellor on 13 April 2026. His term began on 1 August. Earlier
            appointments included Dean of Students and Dean of Planning and
            Quality Assurance.
          </p>
          <a href="https://umat.edu.gh/media-press/news/professor-bernard-kumi-boateng-appointed-vice-chancellor-of-the-university-of-mines-and-technology">
            UMaT appointment announcement ↗
          </a>
        </article>
        <article>
          <h3>Research with Ghanaian industry</h3>
          <p>
            On 20 August 2026, he led UMaT’s delegation at a research review
            with Mining Tools Ghana. Three master’s students, sponsored by the
            company under a 2025 partnership, presented their work on improving
            its filter press technology.
          </p>
          <a href="https://umat.edu.gh/media-press/news/umat-mining-tools-ghana-review-progress-of-research-on-filter-press-technology">
            UMaT research review ↗
          </a>
        </article>
        <article>
          <h3>Academic service across borders</h3>
          <p>
            His appointments include visiting professor at the University of The
            Gambia and external moderator for Geospatial and Space Technology at
            the University of Nairobi. He has also examined work for ITC in the
            Netherlands, where he studied earth observation.
          </p>
          <a href="https://waimm.org/news-and-resources/introducing-the-new-vice-chancellor-of-umat-2026/">
            West African Institute of Mining, Metallurgy and Petroleum ↗
          </a>
        </article>
      </div>
      <div className="bio career-mentorship">
        <div>
          <h3>Teaching & mentorship</h3>
          <p>
            Professor Kumi-Boateng joined UMaT as a lecturer in 2007. He became
            a senior lecturer in 2011, an associate professor in 2016, and a
            professor in 2020.
          </p>
          <p>
            His supervision spans UMaT, the University of The Gambia and Curtin
            University in Australia.
          </p>
        </div>
        <dl className="supervision">
          <div>
            <dt>Undergraduate projects supervised</dt>
            <dd>
              150<sup>+</sup>
            </dd>
          </div>
          <div>
            <dt>Postgraduate projects supervised</dt>
            <dd>
              50<sup>+</sup>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
export function Footer({ sections }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <img src="/emblem.webp" alt="" width="48" height="62" />
          <div>
            <p>Vice Chancellor · UMaT</p>
            <strong>
              Professor Bernard <em>Kumi-Boateng</em>
            </strong>
          </div>
        </div>
        <nav aria-label="Footer navigation">
          {sections.map((name) => (
            <a key={name} href={"#" + name.toLowerCase()}>
              {name}
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-base">
        <p>
          University of Mines and Technology <span>· Tarkwa, Ghana</span>
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
