import React from "react";
import { ROUTE_KEYS } from "../config/routes";

export const useRoute = () => {
  const getRoute = () => {
    const h = (window.location.hash || "#home").replace("#", "");
    return ROUTE_KEYS.includes(h) ? h : "home";
  };

  const [route, setRoute] = React.useState(getRoute);

  React.useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const goto = (r) => {
    window.location.hash = r;
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return [route, goto];
};
