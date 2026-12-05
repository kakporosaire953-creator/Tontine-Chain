import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { getGroups, getPendingContributions, getMyBalance, getMyScore } from '../services/api';

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState({
    groups: 0,
    pendingPayments: 0,
    balance: 0,
    score: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [groupsRes, paymentsRes, balanceRes, scoreRes] = await Promise.all([
          getGroups().catch(() => ({ data: { data: [] } })),
          getPendingContributions().catch(() => ({ data: { data: [] } })),
          getMyBalance().catch(() => ({ data: { data: { balance: 0 } } })),
          getMyScore().catch(() => ({ data: { data: { score: 0 } } })),
        ]);

        setStats({
          groups: groupsRes.data.data?.length || 0,
          pendingPayments: paymentsRes.data.data?.length || 0,
          balance: balanceRes.data.data?.balance || 0,
          score: scoreRes.data.data?.score || 0,
        });
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Chargement...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        {/* Page Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Vue d'ensemble de vos tontines</p>
          </div>
          <button className="btn btn-primary">
            <i className="fas fa-plus-circle"></i> Nouvelle Tontine
          </button>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid-dashboard">
          <div className="stat-card-dashboard stat-card-blue">
            <div className="stat-card-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="stat-card-info">
              <div className="stat-card-value">{stats.groups}</div>
              <div className="stat-card-label">Tontines Actives</div>
            </div>
          </div>

          <div className="stat-card-dashboard stat-card-gold">
            <div className="stat-card-icon">
              <i className="fas fa-wallet"></i>
            </div>
            <div className="stat-card-info">
              <div className="stat-card-value">{stats.balance.toLocaleString()} FCFA</div>
              <div className="stat-card-label">Solde</div>
            </div>
          </div>

          <div className="stat-card-dashboard stat-card-red">
            <div className="stat-card-icon">
              <i className="fas fa-clock"></i>
            </div>
            <div className="stat-card-info">
              <div className="stat-card-value">{stats.pendingPayments}</div>
              <div className="stat-card-label">Paiements en attente</div>
            </div>
          </div>

          <div className="stat-card-dashboard stat-card-green">
            <div className="stat-card-icon">
              <i className="fas fa-star"></i>
            </div>
            <div className="stat-card-info">
              <div className="stat-card-value">{stats.score}/100</div>
              <div className="stat-card-label">Score de Confiance</div>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="dashboard-section">
          <div className="section-header-dashboard">
            <h2>Activités Récentes</h2>
            <a href="/mes-tontines" className="link-primary">
              Voir tout <i className="fas fa-arrow-right"></i>
            </a>
          </div>

          <div className="card">
            <div className="empty-state">
              <i className="fas fa-chart-line"></i>
              <h3>Aucune activité récente</h3>
              <p>Rejoignez ou créez une tontine pour commencer</p>
              <button className="btn btn-primary">
                <i className="fas fa-plus"></i> Créer une tontine
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-section">
          <h2>Actions Rapides</h2>
          <div className="quick-actions-grid">
            <a href="/create-tontine" className="quick-action-card">
              <div className="quick-action-icon quick-action-blue">
                <i className="fas fa-plus-circle"></i>
              </div>
              <h3>Créer une Tontine</h3>
              <p>Lancez votre propre groupe</p>
            </a>

            <a href="/join-tontine" className="quick-action-card">
              <div className="quick-action-icon quick-action-green">
                <i className="fas fa-user-plus"></i>
              </div>
              <h3>Rejoindre</h3>
              <p>Entrez un code d'invitation</p>
            </a>

            <a href="/paiement" className="quick-action-card">
              <div className="quick-action-icon quick-action-gold">
                <i className="fas fa-credit-card"></i>
              </div>
              <h3>Payer</h3>
              <p>Effectuer une cotisation</p>
            </a>

            <a href="/assistant-yao" className="quick-action-card">
              <div className="quick-action-icon quick-action-purple">
                <i className="fas fa-robot"></i>
              </div>
              <h3>Assistant YAO</h3>
              <p>Poser une question</p>
            </a>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
