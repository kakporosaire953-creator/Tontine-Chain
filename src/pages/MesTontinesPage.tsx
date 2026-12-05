import DashboardLayout from '../components/DashboardLayout';

const MesTontinesPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Mes Tontines</h1>
        <p className="page-subtitle">Gérez toutes vos tontines</p>
      </div>

      <div className="card">
        <div className="empty-state">
          <i className="fas fa-users"></i>
          <h3>Aucune tontine</h3>
          <p>Créez ou rejoignez une tontine pour commencer</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MesTontinesPage;
