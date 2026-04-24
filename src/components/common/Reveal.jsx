import React from "react";

export const Reveal = ({ children, delay = 0, as: Tag = "div", ...rest }) => {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={"reveal " + (shown ? "is-in " : "") + (rest.className || "")}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms", ...rest.style }}
      {...Object.fromEntries(Object.entries(rest).filter(([k]) => k !== "className" && k !== "style"))}
    >
      {children}
    </Tag>
  );
};
