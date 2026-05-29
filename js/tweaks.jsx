/* tweaks.jsx — vibe / accent / grain controls */
const { useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "vibe": "editorial",
  "accent": "#7c5cff",
  "grain": 0.5,
  "auras": true
}/*EDITMODE-END*/;

const VIBES = [
  { value: "editorial",  label: "Editorial" },
  { value: "techy",      label: "Techy" },
  { value: "expressive", label: "Expressive" }
];

const ACCENTS = ["#7c5cff", "#c8ff00", "#00e5ff", "#ff5722", "#ff3d8b"];

function PortfolioTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-vibe", t.vibe);
    root.style.setProperty("--accent", t.accent);
    // pick readable ink for the accent
    const dark = ["#c8ff00", "#00e5ff"].includes(t.accent);
    root.style.setProperty("--accent-ink", dark ? "#0a0a0c" : "#ffffff");
    root.style.setProperty("--grain", String(t.grain));
    const aura = document.querySelector(".aura");
    if (aura) aura.style.display = t.auras ? "" : "none";
  }, [t.vibe, t.accent, t.grain, t.auras]);

  return (
    <TweaksPanel>
      <TweakSection label="Vibe" />
      <TweakRadio
        label="Type system"
        value={t.vibe}
        options={VIBES}
        onChange={(v) => setTweak("vibe", v)}
      />
      <TweakSection label="Accent" />
      <TweakColor
        label="Color"
        value={t.accent}
        options={ACCENTS}
        onChange={(v) => setTweak("accent", v)}
      />
      <TweakSection label="Atmosphere" />
      <TweakSlider
        label="Film grain"
        value={t.grain}
        min={0} max={1} step={0.05}
        onChange={(v) => setTweak("grain", v)}
      />
      <TweakToggle
        label="Violet glow"
        value={t.auras}
        onChange={(v) => setTweak("auras", v)}
      />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById("tweaks-root")).render(<PortfolioTweaks />);
