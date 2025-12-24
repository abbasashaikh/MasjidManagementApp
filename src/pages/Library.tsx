import { useEffect, useState } from 'react';
import { bookApi } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { Book } from '@/types/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Plus, Search, BookOpen, Edit, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Library() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const { profile } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    loadBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [books, searchTerm]);

  const loadBooks = async () => {
    setLoading(true);
    const data = await bookApi.getBooks();
    setBooks(data);
    setLoading(false);
  };

  const filterBooks = () => {
    let filtered = books;
    if (searchTerm) {
      filtered = filtered.filter(b =>
        b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.author?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredBooks(filtered);
  };

  const handleSaveBook = async (bookData: Partial<Book>) => {
    let success;
    if (editingBook) {
      success = await bookApi.updateBook(editingBook.id, bookData);
    } else {
      success = await bookApi.createBook({
        ...bookData,
        created_by: profile?.id,
      });
    }

    if (success) {
      toast({
        title: editingBook ? 'Book Updated' : 'Book Added',
        description: `Book has been ${editingBook ? 'updated' : 'added'} successfully.`,
      });
      setDialogOpen(false);
      loadBooks();
    }
  };

  if (loading) {
    return <div className="space-y-6"><Skeleton className="h-8 w-32 mb-2 bg-muted" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Library</h1>
          <p className="text-muted-foreground mt-2">Manage books and library resources</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingBook(null); setDialogOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Book
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
              <DialogDescription>
                {editingBook ? 'Update book information' : 'Add a new book to the library'}
              </DialogDescription>
            </DialogHeader>
            <BookForm
              book={editingBook}
              onSave={handleSaveBook}
              onCancel={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Books</CardTitle>
            <BookOpen className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{books.reduce((sum, b) => sum + (b.total_quantity || 0), 0)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Available</CardTitle>
            <BookOpen className="w-5 h-5 text-sidebar-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{books.reduce((sum, b) => sum + (b.available_quantity || 0), 0)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Titles</CardTitle>
            <BookOpen className="w-5 h-5 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{books.length}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by title or author..."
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
                  <TableHead>Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Available</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No books found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBooks.map((book) => (
                    <TableRow key={book.id}>
                      <TableCell className="font-medium">{book.title}</TableCell>
                      <TableCell>{book.author || '-'}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {book.category}
                        </Badge>
                      </TableCell>
                      <TableCell>{book.total_quantity}</TableCell>
                      <TableCell>{book.available_quantity}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => { setEditingBook(book); setDialogOpen(true); }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={async () => {
                              if (confirm('Delete this book?')) {
                                await bookApi.deleteBook(book.id);
                                loadBooks();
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

function BookForm({
  book,
  onSave,
  onCancel,
}: {
  book: Book | null;
  onSave: (data: Partial<Book>) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<Book>>({
    title: book?.title || '',
    author: book?.author || '',
    category: book?.category || 'general',
    language: book?.language || '',
    total_quantity: book?.total_quantity || 1,
    available_quantity: book?.available_quantity || 1,
    shelf_location: book?.shelf_location || '',
    condition: book?.condition || 'good',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="author">Author</Label>
          <Input
            id="author"
            value={formData.author || ''}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <Select
            value={formData.category}
            onValueChange={(value: any) => setFormData({ ...formData, category: value })}
          >
            <SelectTrigger id="category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="quran">Quran</SelectItem>
              <SelectItem value="hadith">Hadith</SelectItem>
              <SelectItem value="fiqh">Fiqh</SelectItem>
              <SelectItem value="seerah">Seerah</SelectItem>
              <SelectItem value="general">General</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="language">Language</Label>
          <Input
            id="language"
            value={formData.language || ''}
            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="total_quantity">Total Quantity *</Label>
          <Input
            id="total_quantity"
            type="number"
            min="1"
            value={formData.total_quantity}
            onChange={(e) => setFormData({ ...formData, total_quantity: parseInt(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="available_quantity">Available Quantity *</Label>
          <Input
            id="available_quantity"
            type="number"
            min="0"
            value={formData.available_quantity}
            onChange={(e) => setFormData({ ...formData, available_quantity: parseInt(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="shelf_location">Shelf Location</Label>
          <Input
            id="shelf_location"
            value={formData.shelf_location || ''}
            onChange={(e) => setFormData({ ...formData, shelf_location: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="condition">Condition</Label>
          <Select
            value={formData.condition}
            onValueChange={(value: any) => setFormData({ ...formData, condition: value })}
          >
            <SelectTrigger id="condition">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="good">Good</SelectItem>
              <SelectItem value="damaged">Damaged</SelectItem>
              <SelectItem value="lost">Lost</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {book ? 'Update Book' : 'Add Book'}
        </Button>
      </div>
    </form>
  );
}
