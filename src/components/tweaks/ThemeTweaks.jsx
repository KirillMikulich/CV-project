import React from "react";
import { ACCENT_PRESETS } from "../../config/theme";
import {
  TweakColor,
  TweakRadio,
  TweakRow,
  TweakSection,
  TweaksPanel,
  TweakToggle,
} from "./tweaks-panel";

export function ThemeTweaks({ lang, theme, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label={lang === "ru" ? "Тема" : "Theme"} />
      <TweakToggle
        label={lang === "ru" ? "Тёмный режим" : "Dark mode"}
        value={theme.dark}
        onChange={(v) => setTweak("dark", v)}
      />
      <TweakRow label={lang === "ru" ? "Акцент" : "Accent"}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {ACCENT_PRESETS.map((c) => (
            <button
              key={c.value}
              onClick={() => setTweak("accent", c.value)}
              aria-label={c.label}
              title={c.label}
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                border:
                  theme.accent === c.value
                    ? "2px solid rgba(0,0,0,.7)"
                    : "0.5px solid rgba(0,0,0,.15)",
                background: c.value,
                padding: 0,
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </TweakRow>
      <TweakColor
        label={lang === "ru" ? "Свой цвет" : "Custom"}
        value={theme.accent}
        onChange={(v) => setTweak("accent", v)}
      />

      <TweakSection label={lang === "ru" ? "Типографика" : "Typography"} />
      <TweakRadio
        label={lang === "ru" ? "Шрифт" : "Font"}
        value={theme.font}
        options={[
          { value: "sans", label: "Sans" },
          { value: "serif", label: "Serif" },
          { value: "grotesk", label: "Grotesk" },
          { value: "mono", label: "Mono" },
        ]}
        onChange={(v) => setTweak("font", v)}
      />

      <TweakSection label={lang === "ru" ? "Макет" : "Layout"} />
      <TweakRadio
        label={lang === "ru" ? "Плотность" : "Density"}
        value={theme.density}
        options={["compact", "regular", "comfy"]}
        onChange={(v) => setTweak("density", v)}
      />
    </TweaksPanel>
  );
}
