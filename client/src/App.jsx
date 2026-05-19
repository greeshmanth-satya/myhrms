import { useState, useEffect } from "react";
import "./App.css";

function App() {

  // ================= AUTH =================

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [isRegister, setIsRegister] =
    useState(false);

  const [currentUser, setCurrentUser] =
    useState(null);

  const isHR =
    currentUser?.role === "HR";

  const isEmployee =
    currentUser?.role === "Employee";

  // ================= LOGIN =================

  const [loginData, setLoginData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "Employee",
    });

  // ================= ACTIVE PAGE =================

  const [activePage, setActivePage] =
    useState("dashboard");

  // ================= COMPANY SETTINGS =================

  const [companyName, setCompanyName] =
    useState("My HRMS Company");

  // ================= EMPLOYEES =================

  const [employees, setEmployees] =
    useState(() => {

      const saved =
        localStorage.getItem(
          "employees"
        );

      return saved
        ? JSON.parse(saved)
        : [
            {
              _id: 1,
              name: "Sai Ram",
              role: "Manager",
              department: "Cyber",
              salary: 50000,
              status: "Active",
              attendance: "Present",
            },

            {
              _id: 2,
              name: "Ram",
              role: "Doctor",
              department: "Medical",
              salary: 100000,
              status: "Active",
              attendance: "Absent",
            },
          ];

    });

  useEffect(() => {

    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

  }, [employees]);

  // ================= EMPLOYEE FORM =================

  const [formData, setFormData] =
    useState({
      name: "",
      role: "",
      department: "",
      salary: "",
      status: "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  // ================= SEARCH =================

  const [search, setSearch] =
    useState("");

  const filteredEmployees =
    employees.filter(
      (employee) =>
        employee.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  // ================= LEAVE =================

  const [leaveForm, setLeaveForm] =
    useState({
      reason: "",
      days: "",
    });

  const [leaveRequests, setLeaveRequests] =
    useState(() => {

      const saved =
        localStorage.getItem(
          "leaveRequests"
        );

      return saved
        ? JSON.parse(saved)
        : [];

    });

  useEffect(() => {

    localStorage.setItem(
      "leaveRequests",
      JSON.stringify(
        leaveRequests
      )
    );

  }, [leaveRequests]);

  // ================= PAYROLL =================

  const [payrolls] =
    useState([
      {
        id: 1,
        employee: "Sai Ram",
        amount: 50000,
        month: "May",
        status: "Paid",
      },

      {
        id: 2,
        employee: "Ram",
        amount: 70000,
        month: "May",
        status: "Pending",
      },
    ]);

  // ================= TASKS =================

  const [tasks] =
    useState([
      {
        id: 1,
        title: "Update Attendance",
        deadline: "20 May",
        status: "Pending",
      },

      {
        id: 2,
        title: "Team Meeting",
        deadline: "22 May",
        status: "Completed",
      },
    ]);

  // ================= NOTIFICATIONS =================

  const [notifications] =
    useState([
      "Salary Credited",
      "Leave Approved",
      "Meeting at 3 PM",
    ]);

  // ================= RECRUITMENT =================

  const [candidates] =
    useState([
      {
        id: 1,
        name: "John",
        role: "Frontend Developer",
        status: "Interview",
      },

      {
        id: 2,
        name: "David",
        role: "Backend Developer",
        status: "Selected",
      },
    ]);

  // ================= REGISTER =================

  const handleRegister = () => {

    if (
      !loginData.name ||
      !loginData.email ||
      !loginData.password
    ) {

      alert("Fill all fields");
      return;

    }

    const users =
      JSON.parse(
        localStorage.getItem(
          "users"
        )
      ) || [];

    const exists =
      users.find(
        (u) =>
          u.email ===
          loginData.email
      );

    if (exists) {

      alert(
        "User already exists"
      );

      return;

    }

    users.push(loginData);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert(
      "Registration Successful"
    );

    setIsRegister(false);

  };

  // ================= LOGIN =================

  const handleLogin = () => {

    const users =
      JSON.parse(
        localStorage.getItem(
          "users"
        )
      ) || [];

    const foundUser =
      users.find(
        (u) =>
          u.email ===
            loginData.email &&
          u.password ===
            loginData.password
      );

    if (!foundUser) {

      alert(
        "Invalid Email or Password"
      );

      return;

    }

    setCurrentUser(foundUser);

    setIsLoggedIn(true);

    if (
      foundUser.role === "HR"
    ) {

      setActivePage(
        "dashboard"
      );

    } else {

      setActivePage(
        "employeeDashboard"
      );

    }

  };

  // ================= LOGOUT =================

  const logout = () => {

    setIsLoggedIn(false);

    setCurrentUser(null);

  };

  // ================= ADD EMPLOYEE =================

  const addEmployee = () => {

    if (
      !formData.name ||
      !formData.role ||
      !formData.department ||
      !formData.salary ||
      !formData.status
    ) {

      alert(
        "Fill all fields"
      );

      return;

    }

    const newEmployee = {
      _id: Date.now(),
      ...formData,
      attendance: "Present",
    };

    setEmployees([
      ...employees,
      newEmployee,
    ]);

    setFormData({
      name: "",
      role: "",
      department: "",
      salary: "",
      status: "",
    });

  };

  // ================= DELETE =================

  const deleteEmployee = (id) => {

    const updated =
      employees.filter(
        (emp) =>
          emp._id !== id
      );

    setEmployees(updated);

  };

  // ================= EDIT =================

  const editEmployee = (
    employee
  ) => {

    setFormData({
      name: employee.name,
      role: employee.role,
      department:
        employee.department,
      salary: employee.salary,
      status: employee.status,
    });

    deleteEmployee(
      employee._id
    );

  };

  // ================= ATTENDANCE =================

  const markPresent = (id) => {

    setEmployees(
      employees.map((emp) =>
        emp._id === id
          ? {
              ...emp,
              attendance:
                "Present",
            }
          : emp
      )
    );

  };

  const markAbsent = (id) => {

    setEmployees(
      employees.map((emp) =>
        emp._id === id
          ? {
              ...emp,
              attendance:
                "Absent",
            }
          : emp
      )
    );

  };

  // ================= APPLY LEAVE =================

  const applyLeave = () => {

    if (
      !leaveForm.reason ||
      !leaveForm.days
    ) {

      alert("Fill all fields");
      return;

    }

    const newLeave = {

      id: Date.now(),

      employeeName:
        currentUser?.name,

      email:
        currentUser?.email,

      reason:
        leaveForm.reason,

      days:
        leaveForm.days,

      status: "Pending",

    };

    setLeaveRequests([
      ...leaveRequests,
      newLeave,
    ]);

    setLeaveForm({
      reason: "",
      days: "",
    });

  };

  // ================= APPROVE =================

  const approveLeave = (id) => {

    setLeaveRequests(
      leaveRequests.map(
        (leave) =>
          leave.id === id
            ? {
                ...leave,
                status:
                  "Approved",
              }
            : leave
      )
    );

  };

  // ================= REJECT =================

  const rejectLeave = (id) => {

    setLeaveRequests(
      leaveRequests.map(
        (leave) =>
          leave.id === id
            ? {
                ...leave,
                status:
                  "Rejected",
              }
            : leave
      )
    );

  };

  // ================= LOGIN PAGE =================

  if (!isLoggedIn) {

    return (

      <div className="login-page">

        <div className="login-box">

          <h1>
            {isRegister
              ? "Create Account"
              : "HRMS Login"}
          </h1>

          {isRegister && (

            <input
              type="text"
              placeholder="Full Name"
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  name:
                    e.target.value,
                })
              }
            />

          )}

          <input
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setLoginData({
                ...loginData,
                email:
                  e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setLoginData({
                ...loginData,
                password:
                  e.target.value,
              })
            }
          />

          {isRegister && (

            <select
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  role:
                    e.target.value,
                })
              }
            >

              <option>
                Employee
              </option>

              <option>
                HR
              </option>

            </select>

          )}

          {isRegister ? (

            <button
              className="add-btn"
              onClick={
                handleRegister
              }
            >
              Register
            </button>

          ) : (

            <button
              className="add-btn"
              onClick={
                handleLogin
              }
            >
              Login
            </button>

          )}

          <p
            className="switch-auth"
            onClick={() =>
              setIsRegister(
                !isRegister
              )
            }
          >

            {isRegister
              ? "Already have account? Login"
              : "New User? Register"}

          </p>

        </div>

      </div>

    );

  }

  // ================= RENDER PAGE =================

  const renderPage = () => {

    // DASHBOARD

    if (
      activePage ===
      "dashboard"
    ) {

      return (

        <div className="cards">

          <div className="card">
            <h3>Total Employees</h3>
            <h1>{employees.length}</h1>
          </div>

          <div className="card">
            <h3>Present Today</h3>

            <h1>
              {
                employees.filter(
                  (emp) =>
                    emp.attendance ===
                    "Present"
                ).length
              }
            </h1>

          </div>

          <div className="card">
            <h3>Pending Leaves</h3>

            <h1>
              {
                leaveRequests.filter(
                  (leave) =>
                    leave.status ===
                    "Pending"
                ).length
              }
            </h1>

          </div>

          <div className="card">
            <h3>Monthly Payroll</h3>
            <h1>₹12.4L</h1>
          </div>

        </div>

      );

    }

    // EMPLOYEE DASHBOARD

    if (
      activePage ===
      "employeeDashboard"
    ) {

      return (

        <div className="cards">

          <div className="card">
            <h3>Employee</h3>
            <h1>
              {currentUser?.name}
            </h1>
          </div>

          <div className="card">
            <h3>Email</h3>

            <h1
              style={{
                fontSize: "18px",
              }}
            >
              {currentUser?.email}
            </h1>

          </div>

        </div>

      );

    }

    // PROFILE

    if (
      activePage ===
      "profile"
    ) {

      return (

        <div className="form-container">

          <h2>
            Employee Profile
          </h2>

          <div className="card">

            <h3>
              {
                currentUser?.name
              }
            </h3>

            <p>
              Email:
              {
                currentUser?.email
              }
            </p>

            <p>
              Role:
              {
                currentUser?.role
              }
            </p>

          </div>

        </div>

      );

    }

    // TASKS

    if (
      activePage ===
      "tasks"
    ) {

      return (

        <div className="table-container">

          <h2>My Tasks</h2>

          <table>

            <thead>

              <tr>

                <th>Task</th>
                <th>Deadline</th>
                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {tasks.map((task) => (

                <tr
                  key={task.id}
                >

                  <td>
                    {task.title}
                  </td>

                  <td>
                    {
                      task.deadline
                    }
                  </td>

                  <td>
                    {task.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      );

    }

    // NOTIFICATIONS

    if (
      activePage ===
      "notifications"
    ) {

      return (

        <div className="table-container">

          <h2>
            Notifications
          </h2>

          {notifications.map(
            (
              note,
              index
            ) => (

              <div
                key={index}
                className="card"
              >

                <h3>{note}</h3>

              </div>

            )
          )}

        </div>

      );

    }

    // EMPLOYEE PAYROLL

    if (
      activePage ===
      "employeePayroll"
    ) {

      return (

        <div className="table-container">

          <h2>My Payroll</h2>

          <table>

            <thead>

              <tr>

                <th>Month</th>
                <th>Salary</th>
                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td>May</td>

                <td>
                  ₹50,000
                </td>

                <td>Paid</td>

              </tr>

            </tbody>

          </table>

        </div>

      );

    }

    // EMPLOYEES

    if (
      activePage ===
      "employees"
    ) {

      return (

        <>
          <div className="form-container">

            <h2>
              Add Employee
            </h2>

            <div className="form-grid">

              <input
                type="text"
                name="name"
                placeholder="Name"
                value={
                  formData.name
                }
                onChange={
                  handleChange
                }
              />

              <input
                type="text"
                name="role"
                placeholder="Role"
                value={
                  formData.role
                }
                onChange={
                  handleChange
                }
              />

              <input
                type="text"
                name="department"
                placeholder="Department"
                value={
                  formData.department
                }
                onChange={
                  handleChange
                }
              />

              <input
                type="number"
                name="salary"
                placeholder="Salary"
                value={
                  formData.salary
                }
                onChange={
                  handleChange
                }
              />

              <input
                type="text"
                name="status"
                placeholder="Status"
                value={
                  formData.status
                }
                onChange={
                  handleChange
                }
              />

            </div>

            <button
              className="add-btn"
              onClick={
                addEmployee
              }
            >
              Add Employee
            </button>

          </div>

          <div className="table-container">

            <h2>
              Employee Records
            </h2>

            <input
              type="text"
              placeholder="Search Employee"
              className="search-box"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            <table>

              <thead>

                <tr>

                  <th>Name</th>
                  <th>Role</th>
                  <th>
                    Department
                  </th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {filteredEmployees.map(
                  (
                    employee
                  ) => (

                    <tr
                      key={
                        employee._id
                      }
                    >

                      <td>
                        {
                          employee.name
                        }
                      </td>

                      <td>
                        {
                          employee.role
                        }
                      </td>

                      <td>
                        {
                          employee.department
                        }
                      </td>

                      <td>
                        ₹
                        {
                          employee.salary
                        }
                      </td>

                      <td>
                        {
                          employee.status
                        }
                      </td>

                      <td>

                        <button
                          className="edit-btn"
                          onClick={() =>
                            editEmployee(
                              employee
                            )
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteEmployee(
                              employee._id
                            )
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>
        </>

      );

    }

    // ATTENDANCE

    if (
      activePage ===
      "attendance"
    ) {

      return (

        <div className="table-container">

          <h2>
            Attendance
            Management
          </h2>

          <table>

            <thead>

              <tr>

                <th>Name</th>
                <th>
                  Attendance
                </th>
                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {employees.map(
                (
                  employee
                ) => (

                  <tr
                    key={
                      employee._id
                    }
                  >

                    <td>
                      {
                        employee.name
                      }
                    </td>

                    <td>
                      {
                        employee.attendance
                      }
                    </td>

                    <td>

                      <button
                        className="present-btn"
                        onClick={() =>
                          markPresent(
                            employee._id
                          )
                        }
                      >
                        Present
                      </button>

                      <button
                        className="absent-btn"
                        onClick={() =>
                          markAbsent(
                            employee._id
                          )
                        }
                      >
                        Absent
                      </button>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      );

    }

    // LEAVE

    if (
      activePage ===
      "leave"
    ) {

      if (isEmployee) {

        return (

          <>
            <div className="form-container">

              <h2>
                Apply Leave
              </h2>

              <div className="form-grid">

                <input
                  type="text"
                  placeholder="Reason"
                  value={
                    leaveForm.reason
                  }
                  onChange={(e) =>
                    setLeaveForm({
                      ...leaveForm,
                      reason:
                        e.target
                          .value,
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Days"
                  value={
                    leaveForm.days
                  }
                  onChange={(e) =>
                    setLeaveForm({
                      ...leaveForm,
                      days:
                        e.target
                          .value,
                    })
                  }
                />

              </div>

              <button
                className="add-btn"
                onClick={
                  applyLeave
                }
              >
                Apply Leave
              </button>

            </div>

            <div className="table-container">

              <h2>
                My Leave Requests
              </h2>

              <table>

                <thead>

                  <tr>

                    <th>
                      Reason
                    </th>

                    <th>Days</th>

                    <th>
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {leaveRequests
                    .filter(
                      (
                        leave
                      ) =>
                        leave.email ===
                        currentUser?.email
                    )
                    .map(
                      (
                        leave
                      ) => (

                        <tr
                          key={
                            leave.id
                          }
                        >

                          <td>
                            {
                              leave.reason
                            }
                          </td>

                          <td>
                            {
                              leave.days
                            }
                          </td>

                          <td>
                            {
                              leave.status
                            }
                          </td>

                        </tr>

                      )
                    )}

                </tbody>

              </table>

            </div>
          </>

        );

      }

      if (isHR) {

        return (

          <div className="table-container">

            <h2>
              Leave Approval
            </h2>

            <table>

              <thead>

                <tr>

                  <th>
                    Employee
                  </th>

                  <th>
                    Reason
                  </th>

                  <th>Days</th>

                  <th>
                    Status
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {leaveRequests.map(
                  (
                    leave
                  ) => (

                    <tr
                      key={
                        leave.id
                      }
                    >

                      <td>
                        {
                          leave.employeeName
                        }
                      </td>

                      <td>
                        {
                          leave.reason
                        }
                      </td>

                      <td>
                        {
                          leave.days
                        }
                      </td>

                      <td>
                        {
                          leave.status
                        }
                      </td>

                      <td>

                        <button
                          className="present-btn"
                          onClick={() =>
                            approveLeave(
                              leave.id
                            )
                          }
                        >
                          Approve
                        </button>

                        <button
                          className="absent-btn"
                          onClick={() =>
                            rejectLeave(
                              leave.id
                            )
                          }
                        >
                          Reject
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        );

      }

    }

    // PAYROLL

    if (
      activePage ===
      "payroll"
    ) {

      return (

        <div className="table-container">

          <h2>
            Payroll
            Management
          </h2>

          <table>

            <thead>

              <tr>

                <th>
                  Employee
                </th>

                <th>
                  Salary
                </th>

                <th>Month</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {payrolls.map(
                (
                  payroll
                ) => (

                  <tr
                    key={
                      payroll.id
                    }
                  >

                    <td>
                      {
                        payroll.employee
                      }
                    </td>

                    <td>
                      ₹
                      {
                        payroll.amount
                      }
                    </td>

                    <td>
                      {
                        payroll.month
                      }
                    </td>

                    <td>
                      {
                        payroll.status
                      }
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      );

    }

    // RECRUITMENT

    if (
      activePage ===
      "recruitment"
    ) {

      return (

        <div className="table-container">

          <h2>
            Recruitment
          </h2>

          <table>

            <thead>

              <tr>

                <th>
                  Candidate
                </th>

                <th>Role</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {candidates.map(
                (
                  candidate
                ) => (

                  <tr
                    key={
                      candidate.id
                    }
                  >

                    <td>
                      {
                        candidate.name
                      }
                    </td>

                    <td>
                      {
                        candidate.role
                      }
                    </td>

                    <td>
                      {
                        candidate.status
                      }
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      );

    }

    // ANALYTICS

    if (
      activePage ===
      "analytics"
    ) {

      return (

        <div className="cards">

          <div className="card">

            <h3>
              Total Employees
            </h3>

            <h1>
              {
                employees.length
              }
            </h1>

          </div>

          <div className="card">

            <h3>
              Present
            </h3>

            <h1>

              {
                employees.filter(
                  (
                    emp
                  ) =>
                    emp.attendance ===
                    "Present"
                ).length
              }

            </h1>

          </div>

        </div>

      );

    }

    // SETTINGS

    if (
      activePage ===
      "settings"
    ) {

      return (

        <div className="form-container">

          <h2>
            Company Settings
          </h2>

          <input
            type="text"
            value={
              companyName
            }
            onChange={(e) =>
              setCompanyName(
                e.target.value
              )
            }
          />

          <button className="add-btn">
            Save
          </button>

        </div>

      );

    }

  };

  // ================= MAIN RETURN =================

  return (

    <div className="app-container">

      <div className="sidebar">

        <h1>HRMS</h1>

        <ul>

          {isHR && (

            <>
              <li
                onClick={() =>
                  setActivePage(
                    "dashboard"
                  )
                }
              >
                Dashboard
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "employees"
                  )
                }
              >
                Employees
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "attendance"
                  )
                }
              >
                Attendance
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "leave"
                  )
                }
              >
                Leave Approval
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "payroll"
                  )
                }
              >
                Payroll
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "recruitment"
                  )
                }
              >
                Recruitment
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "analytics"
                  )
                }
              >
                Analytics
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "settings"
                  )
                }
              >
                Settings
              </li>
            </>

          )}

          {isEmployee && (

            <>
              <li
                onClick={() =>
                  setActivePage(
                    "employeeDashboard"
                  )
                }
              >
                Dashboard
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "profile"
                  )
                }
              >
                Profile
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "attendance"
                  )
                }
              >
                Attendance
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "leave"
                  )
                }
              >
                Apply Leave
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "tasks"
                  )
                }
              >
                Tasks
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "notifications"
                  )
                }
              >
                Notifications
              </li>

              <li
                onClick={() =>
                  setActivePage(
                    "employeePayroll"
                  )
                }
              >
                Payroll
              </li>
            </>

          )}

        </ul>

      </div>

      <div className="main-content">

        <div className="topbar">

          <h1>

            Welcome,
            {
              currentUser?.name
            }

          </h1>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

        {renderPage()}

      </div>

    </div>

  );

}

export default App;