// The same site as one page, for hosts that only pass a plain #name in the address.
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createMemoryRouter, useLocation } from "react-router";
import { properties } from "../app/data/properties";
import App from "../app/root";
import About from "../app/routes/about";
import Contact from "../app/routes/contact";
import Home from "../app/routes/home";
import NotFound from "../app/routes/not-found";
import Properties from "../app/routes/properties";
import PropertyPage from "../app/routes/property";

const names: Record<string, string> = {
  home: "/", properties: "/properties", about: "/about", contact: "/contact",
  ...Object.fromEntries(properties.map((p) => [p.id, `/properties/${p.id}`])),
};
const nameOf = (path: string) => Object.keys(names).find((n) => names[n] === path) ?? "home";
const fromHash = () => (location.hash ? names[location.hash.slice(1)] : "/");

let last = fromHash() ?? "/";

function Page() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === last) return;
    scrollTo({ top: 0, behavior: "instant" });
    last = pathname;
    if (fromHash() !== pathname) location.hash = nameOf(pathname);
  }, [pathname]);
  return <App />;
}

const router = createMemoryRouter(
  [{
    element: <Page />,
    children: [
      { index: true, element: <Home /> },
      { path: "properties", element: <Properties /> },
      ...properties.map((p) => ({ path: `properties/${p.id}`, element: <PropertyPage /> })),
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  }],
  { initialEntries: [last] },
);

// Back, forward and shared #name links. Names that are not pages, such as #main, are left alone.
addEventListener("hashchange", () => {
  const path = fromHash();
  if (path && path !== router.state.location.pathname) router.navigate(path);
});

createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
