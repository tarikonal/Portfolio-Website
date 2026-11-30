import { interests } from "../data";
import { useReveal } from "../hooks/useReveal";

export function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container reveal">
        <p className="section-label">Hakkımda</p>
        <div className="about-grid">
          <div>
            <h2 className="section-title">
              Kod yazmayı seven, ürün düşünen bir mühendis.
            </h2>
            <p className="section-lead">
              Bilgisayar mühendisliği mezunuyum. Öğrenmeye kendi çabamla
              devam ederek özellikle{" "}
              <strong>.NET Framework / ASP.NET Core</strong> ve{" "}
              <strong>Angular</strong> ile modern web teknolojilerine
              odaklandım. Yeni araçlar öğrenmeyi ve gerçek problemlere çalışan
              çözümler üretmeyi seviyorum.
            </p>
          </div>
          <ul className="interest-list">
            {interests.map((item) => (
              <li key={item}>
                <span aria-hidden="true">▹</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
