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
    <section className="content bio" id="career">
      <div>
        <small>Academic career</small>
        <h2>Teaching & mentorship</h2>
        <p>
          Professor Kumi-Boateng joined UMaT as a lecturer in 2007. He became a
          senior lecturer in 2011, an associate professor in 2016, and a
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
