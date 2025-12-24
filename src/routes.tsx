import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Members from './pages/Members';
import Transactions from './pages/Transactions';
import KidsMakhtab from './pages/KidsMakhtab';
import WomenMakhtab from './pages/WomenMakhtab';
import Activities from './pages/Activities';
import Library from './pages/Library';
import Assets from './pages/Assets';
import Reports from './pages/Reports';
import Admin from './pages/Admin';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Dashboard',
    path: '/',
    element: <Dashboard />
  },
  {
    name: 'Login',
    path: '/login',
    element: <Login />,
    visible: false
  },
  {
    name: 'Profile',
    path: '/profile',
    element: <Profile />,
    visible: false
  },
  {
    name: 'Members',
    path: '/members',
    element: <Members />
  },
  {
    name: 'Transactions',
    path: '/transactions',
    element: <Transactions />
  },
  {
    name: 'Kids Makhtab',
    path: '/kids-makhtab',
    element: <KidsMakhtab />
  },
  {
    name: 'Women Makhtab',
    path: '/women-makhtab',
    element: <WomenMakhtab />
  },
  {
    name: 'Activities',
    path: '/activities',
    element: <Activities />
  },
  {
    name: 'Library',
    path: '/library',
    element: <Library />
  },
  {
    name: 'Assets',
    path: '/assets',
    element: <Assets />
  },
  {
    name: 'Reports',
    path: '/reports',
    element: <Reports />
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <Admin />
  }
];

export default routes;
