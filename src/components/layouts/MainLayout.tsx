import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  BookOpen,
  GraduationCap,
  Calendar,
  Library,
  Package,
  Settings,
  LogOut,
  Menu,
  Building2,
  User,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MainLayoutProps {
  children: ReactNode;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  roles?: string[];
}

const navItems: NavItem[] = [
  { title: 'Dashboard', href: '/', icon: LayoutDashboard },
  { title: 'Members', href: '/members', icon: Users, roles: ['super_admin', 'admin'] },
  { title: 'Transactions', href: '/transactions', icon: DollarSign, roles: ['super_admin', 'admin'] },
  { title: 'Kids Makhtab', href: '/kids-makhtab', icon: BookOpen, roles: ['super_admin', 'admin', 'teacher'] },
  { title: 'Women Makhtab', href: '/women-makhtab', icon: GraduationCap, roles: ['super_admin', 'admin', 'teacher'] },
  { title: 'Activities', href: '/activities', icon: Calendar, roles: ['super_admin', 'admin'] },
  { title: 'Library', href: '/library', icon: Library, roles: ['super_admin', 'admin'] },
  { title: 'Assets', href: '/assets', icon: Package, roles: ['super_admin', 'admin'] },
  { title: 'Reports', href: '/reports', icon: FileText, roles: ['super_admin', 'admin', 'auditor'] },
  { title: 'Admin', href: '/admin', icon: Settings, roles: ['super_admin', 'admin'] },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const { profile } = useAuth();

  const filteredNavItems = navItems.filter(item => {
    if (!item.roles) return true;
    return profile?.role && item.roles.includes(profile.role);
  });

  return (
    <nav className="space-y-1">
      {filteredNavItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.href;
        
        return (
          <Link
            key={item.href}
            to={item.href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              isActive
                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
            )}
          >
            <Icon className="w-5 h-5" />
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}

function Sidebar() {
  return (
    <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-sidebar-background border-r border-sidebar-border">
      <div className="flex items-center gap-2 h-16 px-6 border-b border-sidebar-border">
        <Building2 className="w-8 h-8 text-sidebar-primary" />
        <span className="text-lg font-bold text-sidebar-foreground">Masjid System</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <NavLinks />
      </div>
    </div>
  );
}

function Header() {
  const { profile, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center gap-4 px-4 lg:px-6">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <div className="flex items-center gap-2 h-16 px-6 border-b">
              <Building2 className="w-8 h-8 text-primary" />
              <span className="text-lg font-bold">Masjid System</span>
            </div>
            <div className="p-4">
              <NavLinks onNavigate={() => {}} />
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo for mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <Building2 className="w-6 h-6 text-primary" />
          <span className="font-bold">Masjid System</span>
        </div>

        <div className="flex-1" />

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{profile?.username || 'User'}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{profile?.full_name || profile?.username}</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {profile?.role?.replace('_', ' ')}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile">
                <User className="w-4 h-4 mr-2" />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 lg:pl-64">
        <Header />
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
