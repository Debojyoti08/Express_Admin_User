import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/admin/login');
  };

  return (
    <div className="dashboard-page admin-dashboard">
      <nav className="dashboard-nav admin-nav">
        <div className="nav-brand">🛡️ Admin Console</div>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </nav>
      
      <main className="dashboard-content">
        <header className="content-header">
          <h1>Administrator Overview</h1>
          <p>Full system access granted.</p>
        </header>

        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <h3>Total Users</h3>
            <div className="stat-number">1,284</div>
            <div className="stat-trend up">+12% this month</div>
          </div>
          <div className="admin-stat-card">
            <h3>System Status</h3>
            <div className="stat-number">Healthy</div>
            <div className="stat-trend">All services up</div>
          </div>
          <div className="admin-stat-card">
            <h3>Pending Tasks</h3>
            <div className="stat-number">24</div>
            <div className="stat-trend down">-3 from yesterday</div>
          </div>
        </div>

        <section className="dashboard-section">
          <h2>Server Controls</h2>
          <div className="controls-row">
            <button className="btn-action">Restart Backend</button>
            <button className="btn-action">Flush Logs</button>
            <button className="btn-action danger">Maintenance Mode</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
