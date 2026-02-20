import Nav from "./Nav.jsx";

export default function Footer({ links }) {
  return (
    <footer>
      <Nav links={links} variant="footer" ariaLabel="Footer Navigation" />

      <p className="copyright">
        &copy; {new Date().getFullYear()} My Blog
      </p>
    </footer>
  );
}