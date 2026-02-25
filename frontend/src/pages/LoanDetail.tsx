import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loanApi, userApi, Loan, User } from '../services/api';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  ArrowLeft, 
  User as UserIcon, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

export default function LoanDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loan, setLoan] = useState<Loan | null>(null);
  const [officers, setOfficers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [statusUpdate, setStatusUpdate] = useState({
    status: '',
    notes: '',
    rejectionReason: '',
    creditScore: '',
  });
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchLoan();
    if (user?.role === 'admin') {
      fetchOfficers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchLoan = async () => {
    try {
      const response = await loanApi.getById(id!);
      setLoan(response.data);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Failed to fetch loan details');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOfficers = async () => {
    try {
      const response = await userApi.getOfficers();
      setOfficers(response.data);
    } catch (error) {
      console.error('Failed to fetch officers:', error);
    }
  };

  const handleStatusUpdate = async () => {
    if (!statusUpdate.status) return;

    setIsUpdating(true);
    try {
      await loanApi.updateStatus(id!, {
        status: statusUpdate.status,
        notes: statusUpdate.notes || undefined,
        rejectionReason: statusUpdate.rejectionReason || undefined,
        creditScore: statusUpdate.creditScore ? parseInt(statusUpdate.creditScore) : undefined,
      });
      await fetchLoan();
      setShowStatusDialog(false);
      setStatusUpdate({ status: '', notes: '', rejectionReason: '', creditScore: '' });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Failed to update status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleAssignOfficer = async (officerId: string) => {
    try {
      await loanApi.assign(id!, officerId);
      await fetchLoan();
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Failed to assign officer');
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      submitted: 'bg-blue-100 text-blue-800',
      under_review: 'bg-yellow-100 text-yellow-800',
      credit_check: 'bg-purple-100 text-purple-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      disbursed: 'bg-emerald-100 text-emerald-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'disbursed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-yellow-500" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getNextStatuses = () => {
    if (!loan) return [];
    const transitions: Record<string, string[]> = {
      submitted: ['under_review', 'rejected'],
      under_review: ['credit_check', 'rejected'],
      credit_check: ['approved', 'rejected'],
      approved: ['disbursed'],
      rejected: [],
      disbursed: [],
    };
    return transitions[loan.status] || [];
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="text-center py-12">Loading...</div>
      </Layout>
    );
  }

  if (!loan) {
    return (
      <Layout>
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-gray-500">{error || 'Loan not found'}</p>
          <Button className="mt-4" onClick={() => navigate('/loans')}>
            Back to Loans
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/loans')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">
              {loan.loanType.charAt(0).toUpperCase() + loan.loanType.slice(1)} Loan Application
            </h1>
            <p className="text-gray-500 font-mono text-sm">ID: {loan.id}</p>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(loan.status)}
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(loan.status)}`}>
              {loan.status.replace('_', ' ')}
            </span>
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Loan Details */}
            <Card>
              <CardHeader>
                <CardTitle>Loan Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-gray-500">Loan Amount</p>
                    <p className="text-xl font-semibold">{formatCurrency(loan.amount)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Term</p>
                    <p className="text-xl font-semibold">{loan.termMonths} months</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Interest Rate</p>
                    <p className="text-xl font-semibold">{loan.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Monthly Payment</p>
                    <p className="text-xl font-semibold">
                      {formatCurrency(
                        (loan.amount * (loan.interestRate / 100 / 12) * 
                        Math.pow(1 + loan.interestRate / 100 / 12, loan.termMonths)) /
                        (Math.pow(1 + loan.interestRate / 100 / 12, loan.termMonths) - 1)
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Loan Type</p>
                    <p className="text-xl font-semibold capitalize">{loan.loanType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Application Date</p>
                    <p className="text-xl font-semibold">
                      {new Date(loan.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {loan.purpose && (
                  <div className="mt-6">
                    <p className="text-sm text-gray-500">Purpose</p>
                    <p className="mt-1">{loan.purpose}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Applicant Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="h-5 w-5" />
                  Applicant Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium">{loan.applicantName}</p>
                  </div>
                  {loan.applicantEmail && (
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{loan.applicantEmail}</p>
                    </div>
                  )}
                  {loan.applicantPhone && (
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium">{loan.applicantPhone}</p>
                    </div>
                  )}
                  {loan.monthlyIncome && (
                    <div>
                      <p className="text-sm text-gray-500">Monthly Income</p>
                      <p className="font-medium">{formatCurrency(loan.monthlyIncome)}</p>
                    </div>
                  )}
                  {loan.employmentStatus && (
                    <div>
                      <p className="text-sm text-gray-500">Employment Status</p>
                      <p className="font-medium capitalize">{loan.employmentStatus}</p>
                    </div>
                  )}
                  {loan.employerName && (
                    <div>
                      <p className="text-sm text-gray-500">Employer</p>
                      <p className="font-medium">{loan.employerName}</p>
                    </div>
                  )}
                  {loan.creditScore && (
                    <div>
                      <p className="text-sm text-gray-500">Credit Score</p>
                      <p className="font-medium">{loan.creditScore}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Status History */}
            {loan.statusHistory && loan.statusHistory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Status History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {loan.statusHistory.map((history, index) => (
                      <div key={history.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-blue-500' : 'bg-gray-300'}`} />
                          {index < loan.statusHistory!.length - 1 && (
                            <div className="w-0.5 h-full bg-gray-200 mt-1" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(history.newStatus)}`}>
                              {history.newStatus.replace('_', ' ')}
                            </span>
                            <span className="text-sm text-gray-500">
                              {new Date(history.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">by {history.changedBy}</p>
                          {history.notes && (
                            <p className="text-sm text-gray-500 mt-1">{history.notes}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            {(user?.role === 'loan_officer' || user?.role === 'admin') && getNextStatuses().length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {getNextStatuses().map((status) => (
                    <Button
                      key={status}
                      className="w-full"
                      variant={status === 'rejected' ? 'destructive' : 'default'}
                      onClick={() => {
                        setStatusUpdate({ ...statusUpdate, status });
                        setShowStatusDialog(true);
                      }}
                    >
                      {status === 'under_review' && 'Start Review'}
                      {status === 'credit_check' && 'Run Credit Check'}
                      {status === 'approved' && 'Approve Loan'}
                      {status === 'rejected' && 'Reject Loan'}
                      {status === 'disbursed' && 'Mark as Disbursed'}
                    </Button>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Assign Officer */}
            {user?.role === 'admin' && !loan.assignedOfficerId && (
              <Card>
                <CardHeader>
                  <CardTitle>Assign Officer</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select onValueChange={handleAssignOfficer}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an officer" />
                    </SelectTrigger>
                    <SelectContent>
                      {officers.map((officer) => (
                        <SelectItem key={officer.id} value={officer.id}>
                          {officer.firstName} {officer.lastName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            )}

            {/* Assigned Officer */}
            {loan.assignedOfficerName && (
              <Card>
                <CardHeader>
                  <CardTitle>Assigned Officer</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <UserIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{loan.assignedOfficerName}</p>
                      <p className="text-sm text-gray-500">Loan Officer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Rejection Reason */}
            {loan.status === 'rejected' && loan.rejectionReason && (
              <Card className="border-red-200">
                <CardHeader>
                  <CardTitle className="text-red-600">Rejection Reason</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{loan.rejectionReason}</p>
                </CardContent>
              </Card>
            )}

            {/* Approval Notes */}
            {(loan.status === 'approved' || loan.status === 'disbursed') && loan.approvalNotes && (
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-600">Approval Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{loan.approvalNotes}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Status Update Dialog */}
      <Dialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Update Loan Status to "{statusUpdate.status.replace('_', ' ')}"
            </DialogTitle>
            <DialogDescription>
              This action will update the loan status and notify the applicant.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {statusUpdate.status === 'credit_check' && (
              <div className="space-y-2">
                <Label htmlFor="creditScore">Credit Score</Label>
                <Input
                  id="creditScore"
                  type="number"
                  placeholder="Enter credit score (300-850)"
                  value={statusUpdate.creditScore}
                  onChange={(e) => setStatusUpdate({ ...statusUpdate, creditScore: e.target.value })}
                />
              </div>
            )}

            {statusUpdate.status === 'rejected' && (
              <div className="space-y-2">
                <Label htmlFor="rejectionReason">Rejection Reason *</Label>
                <Textarea
                  id="rejectionReason"
                  placeholder="Explain why the loan is being rejected..."
                  value={statusUpdate.rejectionReason}
                  onChange={(e) => setStatusUpdate({ ...statusUpdate, rejectionReason: e.target.value })}
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any additional notes..."
                value={statusUpdate.notes}
                onChange={(e) => setStatusUpdate({ ...statusUpdate, notes: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowStatusDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleStatusUpdate}
              disabled={isUpdating || (statusUpdate.status === 'rejected' && !statusUpdate.rejectionReason)}
              variant={statusUpdate.status === 'rejected' ? 'destructive' : 'default'}
            >
              {isUpdating ? 'Updating...' : 'Confirm'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
