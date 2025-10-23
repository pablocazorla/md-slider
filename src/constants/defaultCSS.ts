export const defaultCSS = `/* THEME */

/* slide container */
.slide {
  overflow-y: auto;
  padding: 4%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6%;
  color: #fff;

  font-size: 1.2rem;
  text-shadow: 0 2px 7px rgba(0, 0, 0, 0.1);
  background: linear-gradient(
    328deg,
    rgba(76, 58, 180, 1) 0%,
    rgb(119, 7, 160) 48%,
    rgb(163, 34, 148) 100%
  );
}

/* column */
.column {
  max-width: 82%;
  width: fit-content;
}

/* markdown content styles */
img {
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 70vh;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-weight: bold;
  line-height: 1.3;
  margin-bottom: 1rem;
}

h1 {
  font-size: 3.5rem;
  line-height: 1.3;
}
h2 {
  font-size: 2.8rem;
}
h3 {
  font-size: 1.6rem;
}
h4 {
  font-size: 1.4rem;
  font-style: italic;
}

p {
  margin-bottom: 1rem;
}
ul {
  list-style: outside disc;
  padding-left: 1.2rem;
  margin-bottom: 1rem;
  li {
    margin-bottom: 0.5rem;
  }
}
ol {
  list-style: outside decimal;
  padding-left: 1.2rem;
  margin-bottom: 1rem;
  li {
    margin-bottom: 0.5rem;
  }
}
table {
  width: 100%;
  margin-bottom: 1rem;

  thead {
    background-color: rgba(255, 255, 255, 0.1);
    text-align: left;
  }

  th,
  td {
    padding: 0.5rem 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.5);
  }
}

*:last-child {
  margin-bottom: 0 !important;
}`;
