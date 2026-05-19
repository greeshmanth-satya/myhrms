function EmployeeDashboard() {
  const user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  return (
    <div style={{ padding: "40px" }}>
      <h1>Employee Dashboard</h1>

      <h2>Welcome {user?.name}</h2>

      <p>Email: {user?.email}</p>

      <p>Role: {user?.role}</p>
    </div>
  );
}

export default EmployeeDashboard;