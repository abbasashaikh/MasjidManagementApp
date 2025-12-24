import { useEffect, useState } from 'react';
import { kidsMakhtabApi } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { KidsMakhtabStudent, KidsMakhtabAttendance, KidsMakhtabFee } from '@/types/types';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Plus, Search, Users, Calendar, DollarSign, Edit, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function KidsMakhtab() {
  const [students, setStudents] = useState<KidsMakhtabStudent[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<KidsMakhtabStudent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<KidsMakhtabStudent | null>(null);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, boolean>>({});
  const { profile } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm]);

  const loadStudents = async () => {
    setLoading(true);
    const data = await kidsMakhtabApi.getStudents();
    setStudents(data);
    setLoading(false);
  };

  const filterStudents = () => {
    let filtered = students;

    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.parent_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredStudents(filtered);
  };

  const handleAddStudent = () => {
    setEditingStudent(null);
    setDialogOpen(true);
  };

  const handleEditStudent = (student: KidsMakhtabStudent) => {
    setEditingStudent(student);
    setDialogOpen(true);
  };

  const handleDeleteStudent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this student?')) return;

    const success = await kidsMakhtabApi.deleteStudent(id);
    if (success) {
      toast({
        title: 'Student Deleted',
        description: 'Student has been deleted successfully.',
      });
      loadStudents();
    } else {
      toast({
        title: 'Delete Failed',
        description: 'Could not delete student.',
        variant: 'destructive',
      });
    }
  };

  const handleSaveStudent = async (studentData: Partial<KidsMakhtabStudent>) => {
    let success;
    if (editingStudent) {
      success = await kidsMakhtabApi.updateStudent(editingStudent.id, studentData);
    } else {
      success = await kidsMakhtabApi.createStudent({
        ...studentData,
        created_by: profile?.id,
      });
    }

    if (success) {
      toast({
        title: editingStudent ? 'Student Updated' : 'Student Added',
        description: `Student has been ${editingStudent ? 'updated' : 'added'} successfully.`,
      });
      setDialogOpen(false);
      loadStudents();
    } else {
      toast({
        title: 'Save Failed',
        description: 'Could not save student.',
        variant: 'destructive',
      });
    }
  };

  const handleMarkAttendance = async () => {
    const records = Object.entries(attendanceRecords).map(([studentId, present]) => ({
      student_id: studentId,
      date: attendanceDate,
      present,
      marked_by: profile?.id,
    }));

    // Mark attendance for each student
    let successCount = 0;
    for (const record of records) {
      const result = await kidsMakhtabApi.markAttendance(record);
      if (result) successCount++;
    }

    if (successCount > 0) {
      toast({
        title: 'Attendance Marked',
        description: `Attendance recorded for ${successCount} student(s).`,
      });
      setAttendanceRecords({});
    } else {
      toast({
        title: 'Failed',
        description: 'Could not mark attendance.',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-32 mb-2 bg-muted" />
        <div className="grid gap-4 md:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <Skeleton className="h-16 w-full bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Kids Makhtab</h1>
          <p className="text-muted-foreground mt-2">Manage kids makhtab students and attendance</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddStudent}>
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingStudent ? 'Edit Student' : 'Add New Student'}</DialogTitle>
              <DialogDescription>
                {editingStudent ? 'Update student information' : 'Add a new student to kids makhtab'}
              </DialogDescription>
            </DialogHeader>
            <StudentForm
              student={editingStudent}
              onSave={handleSaveStudent}
              onCancel={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Students
            </CardTitle>
            <Users className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Students
            </CardTitle>
            <Users className="w-5 h-5 text-sidebar-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {students.filter(s => s.status === 'active').length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Classes
            </CardTitle>
            <Calendar className="w-5 h-5 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(students.map(s => s.class_level)).size}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="students" className="space-y-4">
        <TabsList>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="attendance">Mark Attendance</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by student or parent name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead>Parent Name</TableHead>
                      <TableHead>Mobile</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                          No students found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredStudents.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.student_name}</TableCell>
                          <TableCell>{student.age}</TableCell>
                          <TableCell>{student.parent_name || '-'}</TableCell>
                          <TableCell>{student.parent_mobile || '-'}</TableCell>
                          <TableCell>{student.class_level}</TableCell>
                          <TableCell>
                            <Badge variant={student.status === 'active' ? 'default' : 'secondary'}>
                              {student.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEditStudent(student)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteStudent(student.id)}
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
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mark Attendance</CardTitle>
              <div className="flex items-center gap-4 mt-4">
                <Label htmlFor="attendance-date">Date:</Label>
                <Input
                  id="attendance-date"
                  type="date"
                  value={attendanceDate}
                  onChange={(e) => setAttendanceDate(e.target.value)}
                  className="w-48"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {students.filter(s => s.status === 'active').map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border rounded-md">
                    <div>
                      <p className="font-medium">{student.student_name}</p>
                      <p className="text-sm text-muted-foreground">Class: {student.class_level}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id={`attendance-${student.id}`}
                        checked={attendanceRecords[student.id] || false}
                        onCheckedChange={(checked) =>
                          setAttendanceRecords({
                            ...attendanceRecords,
                            [student.id]: checked as boolean,
                          })
                        }
                      />
                      <Label htmlFor={`attendance-${student.id}`}>Present</Label>
                    </div>
                  </div>
                ))}
              </div>
              <Button onClick={handleMarkAttendance} className="w-full mt-4">
                Save Attendance
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StudentForm({
  student,
  onSave,
  onCancel,
}: {
  student: KidsMakhtabStudent | null;
  onSave: (data: Partial<KidsMakhtabStudent>) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<KidsMakhtabStudent>>({
    student_name: student?.student_name || '',
    age: student?.age || 0,
    parent_name: student?.parent_name || '',
    parent_mobile: student?.parent_mobile || '',
    class_level: student?.class_level || '',
    teacher_id: student?.teacher_id || '',
    monthly_fee: student?.monthly_fee || 0,
    status: student?.status || 'active',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="student_name">Student Name *</Label>
          <Input
            id="student_name"
            value={formData.student_name}
            onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">Age *</Label>
          <Input
            id="age"
            type="number"
            min="0"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="parent_name">Parent Name</Label>
          <Input
            id="parent_name"
            value={formData.parent_name || ''}
            onChange={(e) => setFormData({ ...formData, parent_name: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="parent_mobile">Parent Mobile</Label>
          <Input
            id="parent_mobile"
            type="tel"
            value={formData.parent_mobile || ''}
            onChange={(e) => setFormData({ ...formData, parent_mobile: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="class_level">Class / Level *</Label>
          <Input
            id="class_level"
            value={formData.class_level}
            onChange={(e) => setFormData({ ...formData, class_level: e.target.value })}
            placeholder="e.g., Beginner, Intermediate"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="teacher_id">Teacher Assigned</Label>
          <Input
            id="teacher_id"
            value={formData.teacher_id || ''}
            onChange={(e) => setFormData({ ...formData, teacher_id: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthly_fee">Monthly Fee</Label>
          <Input
            id="monthly_fee"
            type="number"
            step="0.01"
            min="0"
            value={formData.monthly_fee || 0}
            onChange={(e) => setFormData({ ...formData, monthly_fee: parseFloat(e.target.value) || 0 })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={formData.status}
            onValueChange={(value: any) => setFormData({ ...formData, status: value })}
          >
            <SelectTrigger id="status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {student ? 'Update Student' : 'Add Student'}
        </Button>
      </div>
    </form>
  );
}
