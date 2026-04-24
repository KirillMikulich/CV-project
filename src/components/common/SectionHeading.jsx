import React from "react";
import { Kicker } from "./Kicker";

export const SectionHeading = ({ kicker, children }) => (
  <div className="section-heading">
    <Kicker>{kicker}</Kicker>
    <h1 className="display">{children}</h1>
  </div>
);
