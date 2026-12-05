import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { requestOtp, verifyOtp } from '../services/api';
import { useAuthStore } from '../stores/authStore';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { setToken, setUser } = useAuthStore();
  
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePhoneSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await requestOtp({ phone });
      setStep('otp');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de l\'envoi du code');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await verifyOtp({ phone, otp });
      const { token, user } = response.data.data;
      
      setToken(token);
      setUser(user);
      
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Code invalide');
    } finally {
      setLoading(false);
    }
  };

  const resetLogin = () => {
    setStep('phone');
    setOtp('');
    setError('');
  };

  const quickDemoLogin = () => {
    // Mode démo sans authentification réelle
    setToken('demo-token');
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Form */}
        <div className="auth-form-side">
          <div className="auth-form-container">
            {/* Logo */}
            <div className="auth-logo">
              <img src="/assets/images/logo-tontinechain.jpeg" alt="TontineChain" />
              <span className="logo-text">
                <span className="logo-gold">Tontine</span>
                <span className="logo-blue">Chain</span>
              </span>
            </div>

            {/* Header */}
            <div className="auth-header">
              <h1>Bon retour !</h1>
              <p>Connectez-vous via OTP sécurisé</p>
            </div>

            {error && (
              <div className="alert alert-error">
                <i className="fas fa-exclamation-circle"></i> {error}
              </div>
            )}

            {/* Phone Step */}
            {step === 'phone' && (
              <form className="auth-form" onSubmit={handlePhoneSubmit}>
                <div className="form-group">
                  <label htmlFor="phone">Numéro de Téléphone</label>
                  <div className="input-with-icon">
                    <i className="fas fa-phone"></i>
                    <input
                      type="tel"
                      id="phone"
                      className="form-input"
                      placeholder="+229 97 00 00 00"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <p className="form-hint">
                    Un code OTP vous sera envoyé par SMS ou WhatsApp.
                  </p>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-large btn-block"
                  disabled={loading}
                >
                  <i className="fas fa-paper-plane"></i>{' '}
                  {loading ? 'Envoi...' : 'Recevoir le code OTP'}
                </button>
              </form>
            )}

            {/* OTP Step */}
            {step === 'otp' && (
              <form className="auth-form" onSubmit={handleOtpSubmit}>
                <div className="form-group">
                  <label htmlFor="otp">Code de vérification</label>
                  <div className="otp-input-container">
                    <input
                      type="text"
                      maxLength={6}
                      id="otp"
                      className="form-input"
                      placeholder="000000"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      style={{
                        textAlign: 'center',
                        fontSize: 24,
                        letterSpacing: 10,
                        width: '100%',
                      }}
                      required
                    />
                  </div>
                  <p className="form-hint" style={{ textAlign: 'center' }}>
                    Code envoyé au <span>{phone}</span>
                  </p>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-large btn-block"
                  disabled={loading}
                >
                  <i className="fas fa-check-circle"></i>{' '}
                  {loading ? 'Vérification...' : 'Vérifier & Se connecter'}
                </button>

                <button
                  type="button"
                  className="btn btn-link btn-block"
                  onClick={resetLogin}
                  style={{ marginTop: 10 }}
                >
                  Modifier le numéro
                </button>
              </form>
            )}

            <div className="divider">
              <span>OU</span>
            </div>

            <button
              type="button"
              className="btn btn-outline btn-large btn-block"
              onClick={() => alert('Connexion wallet à implémenter')}
            >
              <i className="fas fa-wallet"></i> Se connecter avec Wallet
            </button>

            <button
              type="button"
              className="btn btn-link btn-block"
              onClick={quickDemoLogin}
              style={{ marginTop: 15, color: '#64748B', fontWeight: 600 }}
            >
              <i className="fas fa-bolt"></i> Accès Direct (Mode Démo)
            </button>

            {/* Footer */}
            <div className="auth-footer">
              <p>
                Vous n'avez pas de compte ?{' '}
                <Link to="/signup" className="link-primary">
                  Créer un compte
                </Link>
              </p>
            </div>

            {/* Back to Home */}
            <div className="auth-back">
              <Link to="/">
                <i className="fas fa-arrow-left"></i> Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side - Visual */}
        <div className="auth-visual-side">
          <div className="auth-visual-content">
            <div className="auth-visual-badge">
              <i className="fas fa-shield-alt"></i>
              <span>100% Sécurisé</span>
            </div>

            <h2>Vos tontines, sécurisées par la blockchain</h2>
            <p>
              Accédez à votre dashboard, gérez vos cotisations et suivez vos tontines en temps
              réel.
            </p>

            <div className="auth-features">
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <i className="fas fa-lock"></i>
                </div>
                <div>
                  <h4>Sécurité maximale</h4>
                  <p>Smart contracts audités et immuables</p>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <i className="fas fa-eye"></i>
                </div>
                <div>
                  <h4>Transparence totale</h4>
                  <p>Toutes les transactions sur la blockchain</p>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <i className="fas fa-robot"></i>
                </div>
                <div>
                  <h4>Assistant IA YAO</h4>
                  <p>Conseils personnalisés 24/7</p>
                </div>
              </div>
            </div>

            <div className="auth-stats">
              <div className="auth-stat">
                <div className="auth-stat-value">2,450+</div>
                <div className="auth-stat-label">Utilisateurs actifs</div>
              </div>
              <div className="auth-stat">
                <div className="auth-stat-value">850+</div>
                <div className="auth-stat-label">Tontines créées</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
