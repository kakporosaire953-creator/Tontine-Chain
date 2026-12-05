import DashboardLayout from '../components/DashboardLayout';

const CreateTontinePage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Créer une Tontine</h1>
        <p className="page-subtitle">Configurez votre nouvelle tontine</p>
      </div>

      <div className="card">
        <form className="form">
          <div className="form-group">
            <label>Nom de la tontine</label>
            <input type="text" className="form-input" placeholder="Ex: Famille Dupont" />
          </div>
          
          <div className="form-group">
            <label>Montant de cotisation (FCFA)</label>
            <input type="number" className="form-input" placeholder="50000" />
          </div>

          <div className="form-group">
            <label>Fréquence</label>
            <select className="form-input">
              <option>Hebdomadaire</option>
              <option>Mensuel</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            <i className="fas fa-plus-circle"></i> Créer la tontine
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default CreateTontinePage;
