import DashboardLayout from '../components/DashboardLayout';

const PaiementPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Paiements</h1>
        <p className="page-subtitle">Gérez vos cotisations</p>
      </div>

      <div className="card">
        <div className="empty-state">
          <i className="fas fa-credit-card"></i>
          <h3>Aucun paiement en attente</h3>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PaiementPage;
