import { socials } from "../data";
import { useReveal } from "../hooks/useReveal";

export function Contact() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="container reveal">
        <div className="contact-panel">
          <p className="section-label">İletişim</p>
          <h2 className="section-title">Bir proje mi var? Konuşalım.</h2>
          <p className="section-lead">
            İşbirliği, danışmanlık veya sadece merhaba demek için yazın.
            Genelde hızlı dönerim.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href="mailto:tarikonal@gmail.com">
              tarikonal@gmail.com
            </a>
            <div className="social-row">
              {socials
                .filter((s) => s.label !== "E-posta")
                .map((social) => (
                  <a
                    key={social.label}
                    className="social"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {social.label}
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
