function TopBanners() {
  const sponsors = [
    { id: 1, src: "/assets/images.jpeg", alt: "Sponsor 1" },
    { id: 2, src: "/assets/l1.jpeg", alt: "Sponsor 2" },
    { id: 3, src: "/assets/l2.jpeg", alt: "Sponsor 3" },
  ];

  return (
    <section className="sponsors-section">

      <div className="sponsors-grid">
        {sponsors.map((s) => (
          <div key={s.id} className="sponsor-card">
            <img src={s.src} alt={s.alt} className="sponsor-logo" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default TopBanners;
