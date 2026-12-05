import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <div className="logo">
            <img src="/assets/images/logo-tontinechain.jpeg" alt="TontineChain" />
            <span className="logo-text">
              <span className="logo-gold">Tontine</span>
              <span className="logo-blue">Chain</span>
            </span>
          </div>

          <div className="nav-links pill-nav">
            <a href="#probleme" className="active">
              Problème
            </a>
            <a href="#solution">Solution</a>
            <a href="#fonctionnalites">Fonctionnalités</a>
            <a href="#comment">Comment ça marche</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="nav-buttons">
            <Link to="/login" className="nav-link-bold">
              Connexion
            </Link>
            <button
              className="btn btn-dark-pill"
              onClick={() => (window.location.href = '/signup')}
            >
              <span>Commencer</span>{' '}
              <i className="fas fa-chevron-right" style={{ marginLeft: 5, fontSize: 12 }}></i>
            </button>
          </div>

          <button className="menu-toggle" onClick={toggleMenu}>
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#probleme">Problème</a>
          <a href="#solution">Solution</a>
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#comment">Comment ça marche</a>
          <a href="#faq">FAQ</a>
          <button
            className="btn btn-outline btn-block"
            onClick={() => (window.location.href = '/login')}
          >
            Connexion
          </button>
          <Link to="/signup">
            <button className="btn btn-dark-pill btn-block" style={{ marginTop: 10 }}>
              Commencer
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
