import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-left">
            <div className="badge">
              <span className="badge-text">TontineChain</span>
              <span className="badge-separator">•</span>
              <span>
                Cotonou <i className="fas fa-map-marker-alt"></i>
              </span>
            </div>

            <h1 className="hero-title">
              La Première Tontine <span className="text-green">100% Sécurisée</span> au Bénin
            </h1>

            <div className="trust-badges">
              <span className="trust-badge trust-badge-green">
                <i className="fas fa-check-circle"></i> Fini les détournements
              </span>
              <span className="trust-badge trust-badge-blue">
                <i className="fas fa-robot"></i> Paiements automatiques
              </span>
              <span className="trust-badge trust-badge-gold">
                <i className="fas fa-eye"></i> 100% transparent
              </span>
            </div>

            <p className="hero-description">
              Fini les <strong>détournements</strong> et les <strong>retards de paiement</strong> !
              Cotisez avec vos proches, et récupérez votre cagnotte à temps garanti par notre
              technologie anti-fraude. Sécurisé via Mobile Money.
            </p>

            <div className="hero-stats">
              <div className="stat-card">
                <div className="stat-number stat-red">600+</div>
                <div className="stat-label">Plaintes/an</div>
              </div>
              <div className="stat-card">
                <div className="stat-number stat-green">200Mds</div>
                <div className="stat-label">FCFA gérés</div>
              </div>
              <div className="stat-card">
                <div className="stat-number stat-blue">70%</div>
                <div className="stat-label">Femmes</div>
              </div>
            </div>

            <div className="hero-buttons">
              <Link to="/signup">
                <button className="btn btn-primary btn-large">
                  <i className="fas fa-plus-circle"></i> Créer ma Tontine
                </button>
              </Link>
              <Link to="/signup">
                <button className="btn btn-outline btn-large">
                  <i className="fas fa-users"></i> Rejoindre une Tontine
                </button>
              </Link>
            </div>

            <div className="trust-items">
              <div className="trust-item">
                <i className="fas fa-shield-alt"></i>
                <span>Smart contracts audités</span>
              </div>
              <div className="trust-item">
                <i className="fas fa-network-wired"></i>
                <span>Réseau sécurisé Bénin</span>
              </div>
            </div>
          </div>

          <div className="hero-right slide-up">
            <div className="laptop-container">
              <div className="laptop-screen">
                <div className="laptop-display">
                  <img src="/assets/images/Capture.PNG" alt="TontineChain Dashboard Interface" />
                </div>
              </div>
              <div className="laptop-bottom"></div>
              <div className="mockup-label">
                <i className="fas fa-desktop"></i>
                <span>Interface Dashboard TontineChain — Version 2.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
