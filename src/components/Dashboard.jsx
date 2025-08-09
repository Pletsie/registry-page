function Dashboard({ userEmail, onLogout }) {
  return (
    <div>
      <h2>Welcome, {userEmail}!</h2>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
