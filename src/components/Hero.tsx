import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cvUrl, roles } from "../data";

export function Hero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [spot, setSpot] = useState({ x: 50, y: 35 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      setSpot({ x, y });
    };

    stage.addEventListener("pointermove", onMove);
    return () => stage.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      ref={stageRef}
      className="hero"
      id="top"
      style={
        {
          "--spot-x": `${spot.x}%`,
          "--spot-y": `${spot.y}%`,
        } as CSSProperties
      }
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-spot" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">Ankara · Computer Engineer</p>
          <h1 className="hero-name">
            Tarık
            <span>Önal</span>
          </h1>
          <p className="hero-role" aria-live="polite">
            <span className="hero-role-prefix">Ben bir</span>
            <span className="hero-role-value" key={roles[roleIndex]}>
              {roles[roleIndex]}
            </span>
          </p>
          <p className="hero-lead">
            .NET ve Angular ile güvenilir web ürünleri tasarlıyor, problemleri
            sade mimariye indirgeyip kullanıcıya hızlı deneyim sunuyorum.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Projeleri gör
            </a>
            <a
              className="btn btn-ghost"
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
            >
              CV indir
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait-frame">
            <img
              src="/tarik-onal.jpg"
              alt="Tarık Önal portresi"
              className="hero-portrait"
              width={420}
              height={420}
            />
          </div>
          <div className="hero-chip hero-chip-a">.NET · Angular</div>
          <div className="hero-chip hero-chip-b">Ankara, TR</div>
        </div>
      </div>
    </section>
  );
}
