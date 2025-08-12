import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from 'react-router-dom';
import Login from './components/Login';
import Search from './components/Search';
import RootLayout from './RootLayout';
import PageNotFound from './components/PageNotFound';
import Dashboard from './components/Dashboard';

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
    errorElement: <PageNotFound />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '', element: <Dashboard /> },
      {
        path: '/search',
        element: <Search />,
      },
    ],
  },
]);

export default function Router() {
  return <RouterProvider router={router} />;
}
