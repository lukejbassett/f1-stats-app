import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", icon: "", label: "Home" },
  { to: "/drivers", icon: "", label: "Drivers" },
  { to: "/teams", icon: "", label: "Teams" },
  { to: "/standings", icon: "", label: "Standings" },
  { to: "/races", icon: "", label: "Races" },
  { to: "/games", icon: "", label: "Games" },
];

export function Navbar() {
  return (
    <nav>
      <ul>
        {navLinks.map(({ to, icon, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `
                 ${isActive ? "" : ""}`
              }
            >
              {icon && <span>{icon}</span>}
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
