import { Link } from 'react-router-dom';

const SignupPage: React.FC = () => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-form-side">
          <div className="auth-form-container">
            <div className="auth-logo">
              <img src="/assets/images/logo-tontinechain.jpeg" alt="TontineChain" />
              <span className="logo-text">
                <span className="logo-gold">Tontine</span>
                <span className="logo-blue">Chain</span>
              </span>
            </div>

            <div className="auth-header">
              <h1>Créer un compte</h1>
              <p>Rejoignez TontineChain en quelques secondes</p>
            </div>

            <form className="auth-form">
              <div className="form-group">
                <label htmlFor="name">Nom complet</label>
                <input
                  type="text"
                  id="name"
                  className="form-input"
                  placeholder="Votre nom"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Numéro de téléphone</label>
                <input
                  type="tel"
                  id="phone"
                  className="form-input"
                  placeholder="+229 97 00 00 00"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-large btn-block">
                <i className="fas fa-user-plus"></i> Créer mon compte
              </button>
            </form>

            <div className="auth-footer">
              <p>
                Vous avez déjà un compte ?{' '}
                <Link to="/login" className="link-primary">
                  Se connecter
                </Link>
              </p>
            </div>

            <div className="auth-back">
              <Link to="/">
                <i className="fas fa-arrow-left"></i> Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>

        <div className="auth-visual-side">
          <div className="auth-visual-content">
            <h2>Rejoignez 2,450+ utilisateurs</h2>
            <p>Sécurisez votre épargne avec la blockchain</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
