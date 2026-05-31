import Particles, { ParticlesProvider, useParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

const options: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: "transparent" } },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: { value: 150, density: { enable: true, width: 1200, height: 800 } },
    color: { value: ["#ffffff", "#e0f2fe", "#f8fafc"] },
    links: {
      enable: true,
      color: "#ffffff",
      distance: 140,
      opacity: 0.3,
      width: 1,
    },
    move: {
      enable: true,
      speed: 0.8,
      direction: "none",
      outModes: { default: "out" },
    },
    opacity: { value: { min: 0.3, max: 0.7 } },
    size: { value: { min: 1.5, max: 3.5 } },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "grab" },
    },
    modes: {
      grab: { distance: 160, links: { opacity: 0.5 } },
    },
  },
};

async function init(engine: Engine) {
  await loadSlim(engine);
}

function ParticlesInner() {
  const { loaded } = useParticlesProvider();
  if (!loaded) return null;
  return (
    <Particles
      id="tsparticles"
      options={options}
      className="pointer-events-none absolute inset-0"
    />
  );
}

export function ParticlesBackground() {
  return (
    <ParticlesProvider init={init}>
      <ParticlesInner />
    </ParticlesProvider>
  );
}
