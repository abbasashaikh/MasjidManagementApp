import { useEffect, useState } from 'react';
import { activityApi } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { Activity } from '@/types/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Plus, Search, Calendar, Edit, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const { profile } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    loadActivities();
  }, []);

  useEffect(() => {
    filterActivities();
  }, [activities, searchTerm, typeFilter]);

  const loadActivities = async () => {
    setLoading(true);
    const data = await activityApi.getActivities();
    setActivities(data);
    setLoading(false);
  };

  const filterActivities = () => {
    let filtered = activities;

    if (typeFilter !== 'all') {
      filtered = filtered.filter(a => a.activity_type === typeFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(a =>
        a.activity_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredActivities(filtered);
  };

  const handleSaveActivity = async (activityData: Partial<Activity>) => {
    let success;
    if (editingActivity) {
      success = await activityApi.updateActivity(editingActivity.id, activityData);
    } else {
      success = await activityApi.createActivity({
        ...activityData,
        created_by: profile?.id,
      });
    }

    if (success) {
      toast({
        title: editingActivity ? 'Activity Updated' : 'Activity Added',
        description: `Activity has been ${editingActivity ? 'updated' : 'added'} successfully.`,
      });
      setDialogOpen(false);
      loadActivities();
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-32 mb-2 bg-muted" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Activities</h1>
          <p className="text-muted-foreground mt-2">Manage masjid activities and events</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingActivity(null); setDialogOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Activity
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingActivity ? 'Edit Activity' : 'Add New Activity'}</DialogTitle>
              <DialogDescription>
                {editingActivity ? 'Update activity information' : 'Add a new activity or event'}
              </DialogDescription>
            </DialogHeader>
            <ActivityForm
              activity={editingActivity}
              onSave={handleSaveActivity}
              onCancel={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Activities
            </CardTitle>
            <Calendar className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activities.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              This Month
            </CardTitle>
            <Calendar className="w-5 h-5 text-sidebar-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {activities.filter(a => new Date(a.date).getMonth() === new Date().getMonth()).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Event Types
            </CardTitle>
            <Calendar className="w-5 h-5 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(activities.map(a => a.activity_type)).size}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="islamic_class">Islamic Class</SelectItem>
                <SelectItem value="nikah">Nikah</SelectItem>
                <SelectItem value="janazah">Janazah</SelectItem>
                <SelectItem value="iftar">Iftar</SelectItem>
                <SelectItem value="charity">Charity Drive</SelectItem>
                <SelectItem value="community">Community Event</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Activity Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Participants</TableHead>
                  <TableHead>Expenses</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredActivities.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No activities found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredActivities.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell className="font-medium">{activity.activity_name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {activity.activity_type.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(activity.date).toLocaleDateString()}</TableCell>
                      <TableCell>{activity.participants || '-'}</TableCell>
                      <TableCell>${Number(activity.expenses || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => { setEditingActivity(activity); setDialogOpen(true); }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={async () => {
                              if (confirm('Delete this activity?')) {
                                await activityApi.deleteActivity(activity.id);
                                loadActivities();
                              }
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ActivityForm({
  activity,
  onSave,
  onCancel,
}: {
  activity: Activity | null;
  onSave: (data: Partial<Activity>) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<Activity>>({
    activity_name: activity?.activity_name || '',
    activity_type: activity?.activity_type || 'islamic_class',
    date: activity?.date || new Date().toISOString().split('T')[0],
    description: activity?.description || '',
    participants: activity?.participants || '',
    expenses: activity?.expenses || 0,
    donations_received: activity?.donations_received || 0,
    remarks: activity?.remarks || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="activity_name">Activity Name *</Label>
          <Input
            id="activity_name"
            value={formData.activity_name}
            onChange={(e) => setFormData({ ...formData, activity_name: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="activity_type">Activity Type *</Label>
          <Select
            value={formData.activity_type}
            onValueChange={(value: any) => setFormData({ ...formData, activity_type: value })}
          >
            <SelectTrigger id="activity_type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="islamic_class">Islamic Class</SelectItem>
              <SelectItem value="nikah">Nikah</SelectItem>
              <SelectItem value="janazah">Janazah</SelectItem>
              <SelectItem value="iftar">Iftar Program</SelectItem>
              <SelectItem value="charity">Charity Drive</SelectItem>
              <SelectItem value="community">Community Event</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Date *</Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="participants">Participants</Label>
          <Input
            id="participants"
            value={formData.participants || ''}
            onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
            placeholder="Number or names"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="expenses">Expenses</Label>
          <Input
            id="expenses"
            type="number"
            step="0.01"
            min="0"
            value={formData.expenses || 0}
            onChange={(e) => setFormData({ ...formData, expenses: parseFloat(e.target.value) || 0 })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="donations_received">Donations Received</Label>
          <Input
            id="donations_received"
            type="number"
            step="0.01"
            min="0"
            value={formData.donations_received || 0}
            onChange={(e) => setFormData({ ...formData, donations_received: parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Activity description"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="remarks">Remarks</Label>
        <Input
          id="remarks"
          value={formData.remarks || ''}
          onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
          placeholder="Additional notes"
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {activity ? 'Update Activity' : 'Add Activity'}
        </Button>
      </div>
    </form>
  );
}
