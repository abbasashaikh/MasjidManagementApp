import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { dashboardApi } from '@/db/api';
import type { DashboardStats } from '@/types/types';
import {
  Users,
  DollarSign,
  BookOpen,
  GraduationCap,
  Library,
  Package,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    const data = await dashboardApi.getStats();
    setStats(data);
    setLoading(false);
  };

  const statCards = [
    {
      title: 'Total Members',
      value: stats?.totalMembers || 0,
      subtitle: `${stats?.activeMembers || 0} active`,
      icon: Users,
      color: 'text-primary',
      link: '/members',
    },
    {
      title: 'This Month Donations',
      value: `$${stats?.totalDonationsThisMonth.toFixed(2) || '0.00'}`,
      subtitle: 'Monthly collection',
      icon: DollarSign,
      color: 'text-sidebar-primary',
      link: '/transactions',
    },
    {
      title: 'This Year Donations',
      value: `$${stats?.totalDonationsThisYear.toFixed(2) || '0.00'}`,
      subtitle: 'Yearly collection',
      icon: TrendingUp,
      color: 'text-chart-3',
      link: '/transactions',
    },
    {
      title: 'Kids Makhtab',
      value: stats?.kidsStudents || 0,
      subtitle: 'Active students',
      icon: BookOpen,
      color: 'text-chart-2',
      link: '/kids-makhtab',
    },
    {
      title: 'Women Makhtab',
      value: stats?.womenStudents || 0,
      subtitle: 'Active students',
      icon: GraduationCap,
      color: 'text-chart-4',
      link: '/women-makhtab',
    },
    {
      title: 'Books Issued',
      value: stats?.booksIssued || 0,
      subtitle: 'Currently borrowed',
      icon: Library,
      color: 'text-chart-5',
      link: '/library',
    },
    {
      title: 'Assets In Use',
      value: stats?.assetsInUse || 0,
      subtitle: 'Currently issued',
      icon: Package,
      color: 'text-primary',
      link: '/assets',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome to Masjid Management System</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(7)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <Skeleton className="h-4 w-24 bg-muted" />
                <Skeleton className="h-8 w-8 rounded-full bg-muted" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2 bg-muted" />
                <Skeleton className="h-3 w-20 bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome to Masjid Management System</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
                <Icon className={cn('w-5 h-5', card.color)} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{card.subtitle}</p>
                <Button variant="ghost" size="sm" className="mt-2 p-0 h-auto" asChild>
                  <Link to={card.link} className="flex items-center gap-1 text-xs">
                    View details
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/members">
                <Users className="w-4 h-4 mr-2" />
                Add New Member
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/transactions">
                <DollarSign className="w-4 h-4 mr-2" />
                Record Donation
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/kids-makhtab">
                <BookOpen className="w-4 h-4 mr-2" />
                Mark Kids Attendance
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/women-makhtab">
                <GraduationCap className="w-4 h-4 mr-2" />
                Mark Women Attendance
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Members</span>
              <span className="font-semibold">{stats?.totalMembers || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Active Members</span>
              <span className="font-semibold">{stats?.activeMembers || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Students</span>
              <span className="font-semibold">
                {(stats?.kidsStudents || 0) + (stats?.womenStudents || 0)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Books in Circulation</span>
              <span className="font-semibold">{stats?.booksIssued || 0}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
