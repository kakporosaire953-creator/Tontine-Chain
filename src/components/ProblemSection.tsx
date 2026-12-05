const ProblemSection: React.FC = () => {
  return (
    <section className="section section-white" id="probleme">
      <div className="container">
        <div className="section-header scroll-reveal">
          <span className="section-badge section-badge-red">
            <i className="fas fa-exclamation-triangle"></i> Le Problème
          </span>
          <h2 className="section-title">
            Les Tontines Traditionnelles :<br />
            <span className="text-red">Risques Majeurs</span>
          </h2>
        </div>

        <div className="problem-image scroll-reveal">
          <img src="/assets/images/femmes-tontine-reunion.png" alt="Femmes en réunion de tontine" />
        </div>

        <div className="stats-grid">
          <div className="stat-box stat-box-white scroll-reveal hover-lift">
            <div className="stat-box-number">600+</div>
            <div className="stat-box-text">Plaintes enregistrées à Porto-Novo en 2021</div>
            <div className="stat-box-source">Source: ANSSFD</div>
          </div>
          <div className="stat-box stat-box-blue scroll-reveal hover-lift animate-delay-100">
            <div className="stat-box-number">15-20%</div>
            <div className="stat-box-text">Des tontines connaissent des incidents majeurs</div>
            <div className="stat-box-source">Source: Journal La Nation</div>
          </div>
          <div className="stat-box stat-box-green scroll-reveal hover-lift animate-delay-200">
            <div className="stat-box-number">200Mds</div>
            <div className="stat-box-text">FCFA dans la microfinance béninoise</div>
            <div className="stat-box-source">Source: Lelart & Gnansounou</div>
          </div>
        </div>

        {/* Problems grid would continue here - keeping it simple for now */}
      </div>
    </section>
  );
};

export default ProblemSection;
