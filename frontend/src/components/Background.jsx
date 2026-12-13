import { useEffect, useMemo, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function Background() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    loadSlim().then(() => setInit(true));
  }, []);

  const options = useMemo(() => ({
    fullScreen: {
      enable: false
    },
    background: {
      color: "#ece3ff"
    },
    particles: {
      number: {
        value: 120
      },
      color: {
        value: "#8f6fff"
      },
      opacity: {
        value: 0.3
      },
      size: {
        value: { min: 1, max: 4 }
      },
      move: {
        enable: true,
        speed: 0.8
      },
      links: {
        enable: false
      }
    }
  }), []);

  if (!init) return null;

  return <Particles id="particles" options={options} />;
}