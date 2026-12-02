import React from "react";
export function Biography() {
  return (
    <section className="bio content" id="profile">
      <div>
        <small>Biography</small>
        <h2>From Tarkwa’s School of Mines to Vice Chancellor.</h2>
      </div>
      <div>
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
          He has supervised over 150 undergraduate and over 50 postgraduate
          research projects across Ghana, The Gambia and Australia.
        </p>
      </div>
      <dl>
        <dt>2007</dt>
        <dd>Joined UMaT as Lecturer</dd>
        <dt>2011</dt>
        <dd>Senior Lecturer</dd>
        <dt>2016</dt>
        <dd>Associate Professor</dd>
        <dt>2020</dt>
        <dd>Professor</dd>
      </dl>
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <span className="footer-brand">
        <img
          className="brand-mark"
          src="/emblem.webp"
          alt=""
          width="34"
          height="44"
        />
        Bernard Kumi-Boateng
      </span>
      <a href="https://umat.edu.gh/media-press/news/brief-profile-of-prof-bernard-kumi-boateng">
        Biography & portrait courtesy of UMaT ↗
      </a>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
