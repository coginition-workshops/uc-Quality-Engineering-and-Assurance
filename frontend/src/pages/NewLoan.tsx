import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loanApi } from '../services/api';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, Loader2, Home, Car, User } from 'lucide-react';

export default function NewLoan() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    loanType: '',
    amount: '',
    termMonths: '',
    purpose: '',
    monthlyIncome: '',
    employmentStatus: '',
    employerName: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const loanTypes = [
    { value: 'personal', label: 'Personal Loan', icon: User, rate: '12.5%', description: 'For personal expenses, debt consolidation, etc.' },
    { value: 'home', label: 'Home Loan', icon: Home, rate: '7.5%', description: 'For purchasing or refinancing a home' },
    { value: 'auto', label: 'Auto Loan', icon: Car, rate: '9.0%', description: 'For purchasing a new or used vehicle' },
  ];

  const termOptions = [
    { value: '12', label: '12 months' },
    { value: '24', label: '24 months' },
    { value: '36', label: '36 months' },
    { value: '48', label: '48 months' },
    { value: '60', label: '60 months' },
    { value: '120', label: '120 months (Home only)' },
    { value: '180', label: '180 months (Home only)' },
    { value: '240', label: '240 months (Home only)' },
    { value: '360', label: '360 months (Home only)' },
  ];

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.loanType || !formData.amount || !formData.termMonths) {
      setError('Please fill in all required fields');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid loan amount');
      return;
    }

    setIsLoading(true);

    try {
      const response = await loanApi.create({
        loanType: formData.loanType,
        amount: amount,
        termMonths: parseInt(formData.termMonths),
        purpose: formData.purpose || undefined,
        monthlyIncome: formData.monthlyIncome ? parseFloat(formData.monthlyIncome) : undefined,
        employmentStatus: formData.employmentStatus || undefined,
        employerName: formData.employerName || undefined,
      });
      navigate(`/loans/${response.data.loanId}`);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Failed to submit application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedLoanType = loanTypes.find(t => t.value === formData.loanType);

  const calculateMonthlyPayment = () => {
    if (!formData.amount || !formData.termMonths || !selectedLoanType) return null;
    const principal = parseFloat(formData.amount);
    const rate = parseFloat(selectedLoanType.rate) / 100 / 12;
    const term = parseInt(formData.termMonths);
    const payment = (principal * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
    return isNaN(payment) ? null : payment;
  };

  const monthlyPayment = calculateMonthlyPayment();

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/loans')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Apply for a Loan</h1>
            <p className="text-gray-500">Fill out the form below to submit your application</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Loan Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Loan Type</CardTitle>
              <CardDescription>Choose the type of loan that best fits your needs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {loanTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = formData.loanType === type.value;
                  return (
                    <div
                      key={type.value}
                      onClick={() => handleChange('loanType', type.value)}
                      className={`
                        p-4 rounded-lg border-2 cursor-pointer transition-all
                        ${isSelected 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-full ${isSelected ? 'bg-blue-100' : 'bg-gray-100'}`}>
                          <Icon className={`h-5 w-5 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
                        </div>
                        <div>
                          <p className="font-medium">{type.label}</p>
                          <p className="text-sm text-gray-500">Rate: {type.rate}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">{type.description}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Loan Details */}
          <Card>
            <CardHeader>
              <CardTitle>Loan Details</CardTitle>
              <CardDescription>Enter the loan amount and term</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Loan Amount ($) *</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={formData.amount}
                    onChange={(e) => handleChange('amount', e.target.value)}
                    min="1000"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="termMonths">Loan Term *</Label>
                  <Select value={formData.termMonths} onValueChange={(v) => handleChange('termMonths', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select term" />
                    </SelectTrigger>
                    <SelectContent>
                      {termOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="purpose">Purpose of Loan</Label>
                <Textarea
                  id="purpose"
                  placeholder="Describe what you plan to use the loan for..."
                  value={formData.purpose}
                  onChange={(e) => handleChange('purpose', e.target.value)}
                />
              </div>

              {monthlyPayment && (
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Estimated Monthly Payment</p>
                  <p className="text-2xl font-bold text-blue-600">
                    ${monthlyPayment.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Based on {selectedLoanType?.rate} APR for {formData.termMonths} months
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Financial Information */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Information</CardTitle>
              <CardDescription>Help us assess your application (optional but recommended)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyIncome">Monthly Income ($)</Label>
                  <Input
                    id="monthlyIncome"
                    type="number"
                    placeholder="Enter monthly income"
                    value={formData.monthlyIncome}
                    onChange={(e) => handleChange('monthlyIncome', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employmentStatus">Employment Status</Label>
                  <Select value={formData.employmentStatus} onValueChange={(v) => handleChange('employmentStatus', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employed">Employed</SelectItem>
                      <SelectItem value="self-employed">Self-Employed</SelectItem>
                      <SelectItem value="unemployed">Unemployed</SelectItem>
                      <SelectItem value="retired">Retired</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="employerName">Employer Name</Label>
                <Input
                  id="employerName"
                  placeholder="Enter employer name"
                  value={formData.employerName}
                  onChange={(e) => handleChange('employerName', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => navigate('/loans')}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
