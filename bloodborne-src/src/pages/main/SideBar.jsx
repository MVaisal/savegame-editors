import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { SaveContext } from "../../context/context";

function SideBar() {
  const { save } = useContext(SaveContext);
  // useLocation (not document.location.pathname) so the active tab is
  // detected correctly under the web build's HashRouter too.
  const { pathname } = useLocation();

  // The Equipped Gems page is intentionally not a top-level tab: its
  // route needs a selected weapon from Inventory (location.state), so
  // opening it directly would crash; it stays reachable via the
  // inventory "Gems" button, exactly as before.
  const tabs = [
    { to: "/", label: "Inventory", match: /^\/$/ },
    { to: "/storage", label: "Storage", match: /storage/ },
    { to: "/stats", label: "Stats", match: /stats/ },
    { to: "/character", label: "Character", match: /character/ },
    { to: "/bosses", label: "Bosses", match: /bosses/ },
    { to: "/flags", label: "Flags", match: /flags/ },
  ];

  return (
    <div id="toolbar" className={save ? "" : "hide"}>
      <div id="nav">
        {tabs.map(({ to, label, match }) => (
          <Link
            key={to}
            to={to}
            className={
              save && pathname.match(match) ? "nav-link selected" : "nav-link"
            }
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SideBar;
