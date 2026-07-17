function TopBanners() {
  const sponsors = [
    { id: 1, src: "/assets/skcet.png", alt: "SKCET" },
    { id: 2, src: "/assets/dsc.png", alt: "Data Science Club" },
    { id: 3, src: "/assets/zx.png", alt: "ZX" },
  ];

  return (
    <section className="sponsors-section">

      <div className="sponsors-grid">
        {sponsors.map((s) => (
          <div key={s.id} className="sponsor-card">
            <img 
              src={s.src} 
              alt={s.alt} 
              className={`sponsor-logo ${s.alt === "Data Science Club" ? "sponsor-logo-circle" : ""} ${s.alt === "SKCET" ? "sponsor-logo-skcet" : ""}`} 
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default TopBanners;
