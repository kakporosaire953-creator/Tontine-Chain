import DashboardLayout from '../components/DashboardLayout';

const JoinTontinePage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Rejoindre une Tontine</h1>
        <p className="page-subtitle">Entrez le code d'invitation</p>
      </div>

      <div className="card">
        <form className="form">
          <div className="form-group">
            <label>Code d'invitation</label>
            <input type="text" className="form-input" placeholder="Ex: ABC123" />
          </div>

          <button type="submit" className="btn btn-primary">
            <i className="fas fa-user-plus"></i> Rejoindre
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default JoinTontinePage;
