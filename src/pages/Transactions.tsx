import { useEffect, useState } from 'react';
import { transactionApi, memberApi } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { Transaction, Member } from '@/types/types';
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
import { Plus, Search, DollarSign, Download, Calendar } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [purposeFilter, setPurposeFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { profile } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterTransactions();
  }, [transactions, searchTerm, purposeFilter]);

  const loadData = async () => {
    setLoading(true);
    const [txnData, memberData] = await Promise.all([
      transactionApi.getTransactions(),
      memberApi.getMembers(),
    ]);
    setTransactions(txnData);
    setMembers(memberData);
    setLoading(false);
  };

  const filterTransactions = () => {
    let filtered = transactions;

    if (purposeFilter !== 'all') {
      filtered = filtered.filter(t => t.purpose === purposeFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(t =>
        t.transaction_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.member?.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredTransactions(filtered);
  };

  const handleAddTransaction = () => {
    setDialogOpen(true);
  };

  const handleSaveTransaction = async (txnData: Partial<Transaction>) => {
    const success = await transactionApi.createTransaction({
      ...txnData,
      entered_by: profile?.id,
    });

    if (success) {
      toast({
        title: 'Transaction Added',
        description: 'Transaction has been recorded successfully.',
      });
      setDialogOpen(false);
      loadData();
    } else {
      toast({
        title: 'Save Failed',
        description: 'Could not save transaction.',
        variant: 'destructive',
      });
    }
  };

  const getTotalAmount = () => {
    return filteredTransactions.reduce((sum, t) => sum + Number(t.amount), 0);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <Skeleton className="h-8 w-32 mb-2 bg-muted" />
            <Skeleton className="h-4 w-48 bg-muted" />
          </div>
          <Skeleton className="h-10 w-32 bg-muted" />
        </div>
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
          <h1 className="text-3xl font-bold gradient-text">Transactions</h1>
          <p className="text-muted-foreground mt-2">Manage financial transactions and donations</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddTransaction}>
              <Plus className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Transaction</DialogTitle>
              <DialogDescription>Record a new donation or transaction</DialogDescription>
            </DialogHeader>
            <TransactionForm
              members={members}
              onSave={handleSaveTransaction}
              onCancel={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Transactions
            </CardTitle>
            <DollarSign className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredTransactions.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Amount
            </CardTitle>
            <DollarSign className="w-5 h-5 text-sidebar-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${getTotalAmount().toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              This Month
            </CardTitle>
            <Calendar className="w-5 h-5 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${transactions
                .filter(t => new Date(t.date).getMonth() === new Date().getMonth())
                .reduce((sum, t) => sum + Number(t.amount), 0)
                .toFixed(2)}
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
                placeholder="Search by ID or member name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={purposeFilter} onValueChange={setPurposeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by purpose" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Purposes</SelectItem>
                <SelectItem value="monthly_chanda">Monthly Chanda</SelectItem>
                <SelectItem value="yearly_chanda">Yearly Chanda</SelectItem>
                <SelectItem value="zakat">Zakat</SelectItem>
                <SelectItem value="sadaqah">Sadaqah</SelectItem>
                <SelectItem value="ramadan">Ramadan</SelectItem>
                <SelectItem value="building_fund">Building Fund</SelectItem>
                <SelectItem value="emergency_fund">Emergency Fund</SelectItem>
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
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Member</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Mode</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No transactions found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTransactions.map((txn) => (
                    <TableRow key={txn.id}>
                      <TableCell className="font-medium">{txn.transaction_id}</TableCell>
                      <TableCell>{new Date(txn.date).toLocaleDateString()}</TableCell>
                      <TableCell>{txn.member?.full_name || 'Anonymous'}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {txn.purpose.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-bold text-primary">
                        ${Number(txn.amount).toFixed(2)}
                      </TableCell>
                      <TableCell className="capitalize">{txn.payment_mode}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TransactionForm({
  members,
  onSave,
  onCancel,
}: {
  members: Member[];
  onSave: (data: Partial<Transaction>) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<Transaction>>({
    date: new Date().toISOString().split('T')[0],
    member_id: '',
    amount: 0,
    purpose: 'monthly_chanda',
    payment_mode: 'cash',
    payment_reference: '',
    remarks: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      member_id: formData.member_id || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <Label htmlFor="member_id">Member (Optional)</Label>
          <Select
            value={formData.member_id || 'anonymous'}
            onValueChange={(value) => setFormData({ ...formData, member_id: value === 'anonymous' ? '' : value })}
          >
            <SelectTrigger id="member_id">
              <SelectValue placeholder="Select member or anonymous" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="anonymous">Anonymous</SelectItem>
              {members.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.full_name} ({member.member_id})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Amount *</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            value={formData.amount || 0}
            onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="purpose">Purpose *</Label>
          <Select
            value={formData.purpose}
            onValueChange={(value: any) => setFormData({ ...formData, purpose: value })}
          >
            <SelectTrigger id="purpose">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly_chanda">Monthly Chanda</SelectItem>
              <SelectItem value="yearly_chanda">Yearly Chanda</SelectItem>
              <SelectItem value="zakat">Zakat</SelectItem>
              <SelectItem value="sadaqah">Sadaqah</SelectItem>
              <SelectItem value="ramadan">Ramadan Donation</SelectItem>
              <SelectItem value="building_fund">Building Fund</SelectItem>
              <SelectItem value="emergency_fund">Emergency Fund</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="payment_mode">Payment Mode *</Label>
          <Select
            value={formData.payment_mode}
            onValueChange={(value: any) => setFormData({ ...formData, payment_mode: value })}
          >
            <SelectTrigger id="payment_mode">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cash">Cash</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="check">Check</SelectItem>
              <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="payment_reference">Payment Reference</Label>
          <Input
            id="payment_reference"
            value={formData.payment_reference || ''}
            onChange={(e) => setFormData({ ...formData, payment_reference: e.target.value })}
            placeholder="Transaction ID, Check number, etc."
          />
        </div>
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
        <Button type="submit">Add Transaction</Button>
      </div>
    </form>
  );
}
