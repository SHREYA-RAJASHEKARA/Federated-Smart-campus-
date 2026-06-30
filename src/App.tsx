import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Admin from './pages/Admin';
import StudentBoard from './pages/StudentBoard';
import AdminBoard from './pages/AdminBoard';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Faculty from './pages/Faculty';
import Placement from './pages/Placement';
import Federated from './pages/Federated';
import Architecture from './pages/Architecture';
import Srs from './pages/Srs';
import Database from './pages/Database';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import PlacementPrediction from './pages/PlacementPrediction';
import Reports from './pages/Reports';

type AuthUser = {
  username: string;
  role: string;
  route: string;
  displayName: string;
};

const STORAGE_KEY = 'smart-campus-auth';
const USER_STORAGE_KEY = 'smart-campus-users';
const credentials: Array<{ username: string; password: string; role: string; route: string; displayName: string }> = [
  { username: 'student', password: 'student123', role: 'student', route: '/student', displayName: 'Student Portal' },
  { username: 'faculty', password: 'faculty123', role: 'faculty', route: '/faculty', displayName: 'Faculty Workspace' },
  { username: 'placement', password: 'placement123', role: 'placement', route: '/placement', displayName: 'Placement Office' },
  { username: 'admin', password: 'admin123', role: 'admin', route: '/admin-board', displayName: 'Admin Console' }
];

const ProtectedRoute = ({ auth }: { auth: AuthUser | null }) => {
  return auth ? <Outlet /> : <Navigate to="/login" replace />;
};

const AppShell = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;
  const [auth, setAuth] = useState<AuthUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loginError, setLoginError] = useState('');
  const [registerMessage, setRegisterMessage] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  useEffect(() => {
    if (auth) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [auth]);

  const handleLogin = (username: string, password: string) => {
    const storedUsers = typeof window !== 'undefined' ? JSON.parse(window.localStorage.getItem(USER_STORAGE_KEY) || '[]') : [];
    const allUsers = [
      ...credentials,
      ...storedUsers.map((user: { username: string; password: string; role: string; route: string; displayName: string }) => ({
        username: user.username,
        password: user.password,
        role: user.role,
        route: user.route,
        displayName: user.displayName
      }))
    ];

    const match = allUsers.find((credential) => credential.username === username.trim().toLowerCase() && credential.password === password);
    if (!match) {
      setLoginError('Invalid username or password. Try student/student123 or admin/admin123.');
      return;
    }

    setAuth({ username: match.username, role: match.role, route: match.route, displayName: match.displayName });
    setLoginError('');
    navigate(match.route);
  };

  const handleLogout = () => {
    setAuth(null);
    setLoginError('');
    setRegisterMessage('');
    setResetMessage('');
    navigate('/login');
  };

  const handleRegister = (payload: { fullName: string; username: string; password: string; role: string }) => {
    if (typeof window === 'undefined') return;

    const existingUsers = window.localStorage.getItem(USER_STORAGE_KEY);
    const users = existingUsers ? JSON.parse(existingUsers) : [];
    const alreadyExists = users.some((user: { username: string }) => user.username.toLowerCase() === payload.username.toLowerCase());

    if (alreadyExists) {
      setRegisterMessage('That username is already taken.');
      return;
    }

    const roleMap: Record<string, { route: string; displayName: string }> = {
      student: { route: '/student', displayName: 'Student Portal' },
      faculty: { route: '/faculty', displayName: 'Faculty Workspace' },
      placement: { route: '/placement', displayName: 'Placement Office' },
      admin: { route: '/admin-board', displayName: 'Admin Console' }
    };

    const user = { ...payload, username: payload.username.toLowerCase(), route: roleMap[payload.role]?.route || '/student', displayName: roleMap[payload.role]?.displayName || 'Student Portal' };
    users.push(user);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));
    setRegisterMessage('Registration successful. You can now sign in.');
    navigate('/login');
  };

  const handleReset = (username: string) => {
    if (typeof window === 'undefined') return;
    const existingUsers = window.localStorage.getItem(USER_STORAGE_KEY);
    const users = existingUsers ? JSON.parse(existingUsers) : [];
    const match = users.find((user: { username: string }) => user.username.toLowerCase() === username);
    if (!match) {
      setResetMessage('No account found for that username.');
      return;
    }
    setResetMessage(`Password reset requested for ${username}. Use the demo password for this session.`);
  };

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Student Portal', path: '/student' },
    { label: 'Faculty Module', path: '/faculty' },
    { label: 'Placement Module', path: '/placement' },
    { label: 'Admin Console', path: '/admin-board' },
    { label: 'Federated Learning', path: '/federated' },
    { label: 'Analytics', path: '/analytics' },
    { label: 'Architecture', path: '/architecture' },
    { label: 'Database', path: '/database' },
    { label: 'Blueprint', path: '/srs' }
  ].filter((item) => item.path === path || item.path === '/');

  const breadcrumbItems = path === '/' || path === '/login' ? [] : breadcrumbs;

  return (
    <div className="page">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-mark">✦</span>
          <span>SmartCampus AI</span>
        </div>
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          {auth ? (
            <>
              <NavLink to={auth.route}>{auth.displayName}</NavLink>
              <button type="button" className="nav-logout" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
          <NavLink to="/dashboard">Ops</NavLink>
          <NavLink to="/analytics">Analytics</NavLink>
          <NavLink to="/resume-analyzer">Resume</NavLink>
          <NavLink to="/placement-prediction">Prediction</NavLink>
          <NavLink to="/reports">Reports</NavLink>
          <NavLink to="/federated">Federated</NavLink>
          <NavLink to="/database">Database</NavLink>
          <NavLink to="/architecture">Architecture</NavLink>
        </div>
      </nav>

      {breadcrumbItems.length > 0 && (
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <span>Platform</span>
          {breadcrumbItems.map((item, index) => (
            <span key={item.path}>
              <span className="breadcrumb-separator">/</span>
              {index === breadcrumbItems.length - 1 ? <strong>{item.label}</strong> : <NavLink to={item.path}>{item.label}</NavLink>}
            </span>
          ))}
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} loginError={loginError} setLoginError={setLoginError} auth={auth} />} />
        <Route path="/register" element={<Register onRegister={handleRegister} registerMessage={registerMessage} setRegisterMessage={setRegisterMessage} auth={auth} />} />
        <Route path="/forgot-password" element={<ForgotPassword onReset={handleReset} resetMessage={resetMessage} auth={auth} />} />
        <Route element={<ProtectedRoute auth={auth} />}>
          <Route path="/student" element={<StudentBoard />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
          <Route path="/placement-prediction" element={<PlacementPrediction />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/database" element={<Database />} />
          <Route path="/srs" element={<Srs />} />
          <Route path="/federated" element={<Federated />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin-board" element={<AdminBoard />} />
        </Route>
        <Route path="*" element={<Navigate to={auth ? auth.route : '/'} replace />} />
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
};

export default App;
