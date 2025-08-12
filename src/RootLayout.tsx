import './Root.css';
import styles from './Root.module.css';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

function RootLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? styles.active : '')}
                to="/"
              >
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? styles.active : '')}
                to="/search"
              >
                Search
              </NavLink>
            </li>
            <li className={styles.logoutBtn}>
              <button onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;
