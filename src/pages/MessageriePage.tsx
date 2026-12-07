import DashboardLayout from '../components/DashboardLayout';

const MessageriePage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Messagerie</h1>
        <p className="page-subtitle">Communiquez avec les membres</p>
      </div>

      <div className="card">
        <div className="empty-state">
          <i className="fas fa-comments"></i>
          <h3>Aucun message</h3>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MessageriePage;
