import React, { useState } from "react";

export default function App() {
  const [lang, setLang] = useState("en");

  const content = {
    en: {
      title: "KSP Verification Services",
      subtitle: "Design Verification Specialists with Specman e",
      about: "KSP Verification Services is a single-member private company (MIKE) based in Greece, specializing in advanced design verification using Specman e.",
      servicesTitle: "Services",
      services: [
        "Design Verification (Specman e / eRM)",
        "UVM & Verification Methodologies",
        "Testbench Development",
        "Coverage Analysis & Debug",
      ],
      legalTitle: "Legal Information",
      legal: `Company Name: KSP Verification Services MIKE
Registered Office: Thessaloniki, Greece
GEMI Number: XXXXXXXX
VAT Number: ELXXXXXXXXX
Manager: [Full Name]
Email: info@ksp-verification.com`,
    },
    el: {
      title: "KSP Verification Services",
      subtitle: "Εξειδίκευση στο Design Verification με Specman e",
      about: "Η KSP Verification Services είναι Μονοπρόσωπη ΙΚΕ με έδρα την Ελλάδα, εξειδικευμένη στο design verification.",
      servicesTitle: "Υπηρεσίες",
      services: [
        "Design Verification (Specman e / eRM)",
        "Μεθοδολογίες UVM",
        "Ανάπτυξη Testbenches",
        "Coverage Analysis & Debug",
      ],
      legalTitle: "Νομικά Στοιχεία",
      legal: `Επωνυμία: KSP Verification Services ΜΙΚΕ
Έδρα: Θεσσαλονίκη, Ελλάδα
Αρ. ΓΕΜΗ: XXXXXXXX
ΑΦΜ: ELXXXXXXXXX
Διαχειριστής: [Ονοματεπώνυμο]
Email: info@ksp-verification.com`,
    },
  };

  const t = content[lang];

  return (
    <div style={{ minHeight: "100vh", background: "#0b1a3a", color: "white", fontFamily: "Arial" }}>
      <header style={{ padding: 20, display: "flex", justifyContent: "space-between" }}>
        <h2>{t.title}</h2>
        <button onClick={() => setLang(lang === "en" ? "el" : "en")}>
          {lang === "en" ? "GR" : "EN"}
        </button>
      </header>

      <section style={{ textAlign: "center", padding: 40 }}>
        <h1>{t.subtitle}</h1>
        <p>{t.about}</p>
      </section>

      <section style={{ padding: 40 }}>
        <h2>{t.servicesTitle}</h2>
        <ul>
          {t.services.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </section>

      <section style={{ padding: 40 }}>
        <h2>{t.legalTitle}</h2>
        <pre>{t.legal}</pre>
      </section>

      <footer style={{ textAlign: "center", padding: 20 }}>
        © 2026 KSP Verification Services MIKE
      </footer>
    </div>
  );
}
