export default function Nav({ links, variant = "top", ariaLabel }) {
  const listClass =
    variant === "top" ? "nav-list nav-top" : "nav-list nav-footer";

  return (
    <nav aria-label={ariaLabel} role="navigation">
      <ul className={listClass}>
        {links.map((link) => (
          <li key={link.href + link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}