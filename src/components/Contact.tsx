import { useState, type FormEvent } from "react";
import { socials } from "../data";
import { useReveal } from "../hooks/useReveal";

type Status = "idle" | "sending" | "ok" | "error";

export function Contact() {
  const ref = useReveal<HTMLElement>();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("website") || "").trim()) {
      setStatus("ok");
      form.reset();
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/send-mail.php", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "").trim(),
          subject: String(data.get("subject") || "").trim(),
          message: String(data.get("message") || "").trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; hint?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        throw new Error(payload?.error || "Mesaj gönderilemedi.");
      }

      setStatus("ok");
      setError(payload.hint || "");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Bir hata oluştu.");
    }
  }

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="container reveal">
        <div className="contact-layout">
          <div className="contact-panel contact-social-card">
            <p className="section-label">İletişim</p>
            <h2 className="section-title">Sosyal ve hızlı bağlantılar</h2>
            <p className="section-lead">
              GitHub, LinkedIn veya X üzerinden de ulaşabilirsiniz. E-posta için
              yandaki formu kullanın.
            </p>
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
            <a className="btn btn-ghost contact-jump" href="#yazisalim">
              Forma geç →
            </a>
          </div>

          <div className="contact-panel contact-form-card" id="yazisalim">
            <p className="section-label">Yazışalım</p>
            <h2 className="section-title">Mesaj bırak</h2>
            <p className="section-lead contact-form-lead">
              Konu ve metni yazın; posta{" "}
              <strong>admin@tarikonal.com.tr</strong> üzerinden iletilir.
            </p>

            <form className="mail-form" onSubmit={onSubmit} noValidate>
              <label className="hp-field" aria-hidden="true">
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>

              <div className="mail-grid">
                <label className="field">
                  <span>Adınız</span>
                  <input
                    name="name"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Ad Soyad"
                    autoComplete="name"
                  />
                </label>
                <label className="field">
                  <span>E-posta</span>
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    placeholder="ornek@mail.com"
                    autoComplete="email"
                  />
                </label>
              </div>

              <label className="field">
                <span>Konu</span>
                <input
                  name="subject"
                  type="text"
                  required
                  maxLength={140}
                  placeholder="Örn. Proje teklifi"
                />
              </label>

              <label className="field">
                <span>Mesaj</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={4000}
                  placeholder="Kısaca ne konuşmak istediğinizi yazın…"
                />
              </label>

              <div className="mail-actions">
                <button
                  className="btn btn-primary"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Gönderiliyor…" : "Mesajı gönder"}
                </button>
                {status === "ok" ? (
                  <p className="mail-status ok" role="status">
                    Teşekkürler — sunucu mesajı kabul etti.
                    {error ? ` ${error}` : " Gmail Spam ve admin@ webmail’i kontrol et."}
                  </p>
                ) : null}
                {status === "error" ? (
                  <p className="mail-status err" role="alert">
                    {error}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
