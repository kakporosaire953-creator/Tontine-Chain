import DashboardLayout from '../components/DashboardLayout';
import { useAuthStore } from '../stores/authStore';

const ProfilPage: React.FC = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Mon Profil</h1>
        <p className="page-subtitle">Gérez vos informations personnelles</p>
      </div>

      <div className="card">
        <div className="profile-info">
          <div className="profile-avatar-large">
            <i className="fas fa-user"></i>
          </div>

          <div className="profile-details">
            <h2>{user?.name || 'Utilisateur'}</h2>
            <p>{user?.phone || 'Téléphone non renseigné'}</p>
            <p>Email: {user?.email || 'Non renseigné'}</p>
            <p>Score: {user?.score || 0}/100</p>
          </div>
        </div>

        <button className="btn btn-primary">
          <i className="fas fa-edit"></i> Modifier le profil
        </button>
      </div>
    </DashboardLayout>
  );
};

export default ProfilPage;
