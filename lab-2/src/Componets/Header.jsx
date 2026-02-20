import Nav from "./Nav.jsx";

export default function Header({ title, subtitle, links }) {
  return (
    <header>
      <h1>{title}</h1>
      <h2>{subtitle}</h2>

      <Nav links={links} variant="top" ariaLabel="Main Navigation" />
    </header>
  );
}