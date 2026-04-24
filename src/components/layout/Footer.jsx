import React from "react";

export function Footer({ t }) {
  return (
    <footer className="footer">
      <span>{t.footer.copy}</span>
      <span>{t.footer.built}</span>
    </footer>
  );
}
