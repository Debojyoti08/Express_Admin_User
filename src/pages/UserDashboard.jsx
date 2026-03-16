import { useNavigate } from 'react-router-dom';

function UserDashboard() {
  const navigate = useNavigate();
  const mobile = localStorage.getItem('mobile') || 'User';

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="nav-brand">User Portal</div>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </nav>
      
      <main className="dashboard-content">
        <header className="content-header">
          <h1>Welcome back, {mobile}!</h1>
          <p>Your personal dashboard is active.</p>
        </header>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Account Status</span>
            <span className="stat-value status-active">Verified</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Role</span>
            <span className="stat-value">General User</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Last Login</span>
            <span className="stat-value">Just now</span>
          </div>
        </div>

        <section className="dashboard-section">
          <h2>Your Recent Activity</h2>
          <div className="empty-state">
            <p>No recent activity to show.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserDashboard;
