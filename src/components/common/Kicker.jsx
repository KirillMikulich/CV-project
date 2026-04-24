import React from "react";

export const Kicker = ({ children }) => (
  <div className="kicker">
    <span className="kicker-dot" />
    <span>{children}</span>
  </div>
);
