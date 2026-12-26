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
    <nav className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur">
      <ul className="mx-auto flex max-w-6xl items-center gap-1 pl-3 pr-6 py-3">
        {navLinks.map(({ to, icon, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold
                 uppercase tracking-wide transition
                 ${
                   isActive
                     ? "bg-gray-600 text-white"
                     : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                 }`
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
