const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { getDatabase } = require('../database/init');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get all loans (filtered by role)
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = getDatabase();
    let loans;

    if (req.user.role === 'applicant') {
      // Applicants can only see their own loans
      loans = db.prepare(`
        SELECT la.*, u.first_name as applicant_first_name, u.last_name as applicant_last_name,
               o.first_name as officer_first_name, o.last_name as officer_last_name
        FROM loan_applications la
        LEFT JOIN users u ON la.applicant_id = u.id
        LEFT JOIN users o ON la.assigned_officer_id = o.id
        WHERE la.applicant_id = ?
        ORDER BY la.created_at DESC
      `).all(req.user.id);
    } else {
      // Loan officers and admins can see all loans
      loans = db.prepare(`
        SELECT la.*, u.first_name as applicant_first_name, u.last_name as applicant_last_name,
               o.first_name as officer_first_name, o.last_name as officer_last_name
        FROM loan_applications la
        LEFT JOIN users u ON la.applicant_id = u.id
        LEFT JOIN users o ON la.assigned_officer_id = o.id
        ORDER BY la.created_at DESC
      `).all();
    }

    res.json(loans.map(loan => ({
      id: loan.id,
      applicantId: loan.applicant_id,
      applicantName: `${loan.applicant_first_name} ${loan.applicant_last_name}`,
      loanType: loan.loan_type,
      amount: loan.amount,
      termMonths: loan.term_months,
      interestRate: loan.interest_rate,
      purpose: loan.purpose,
      status: loan.status,
      assignedOfficerId: loan.assigned_officer_id,
      assignedOfficerName: loan.officer_first_name ? `${loan.officer_first_name} ${loan.officer_last_name}` : null,
      creditScore: loan.credit_score,
      monthlyIncome: loan.monthly_income,
      employmentStatus: loan.employment_status,
      employerName: loan.employer_name,
      rejectionReason: loan.rejection_reason,
      approvalNotes: loan.approval_notes,
      disbursementDate: loan.disbursement_date,
      createdAt: loan.created_at,
      updatedAt: loan.updated_at
    })));
  } catch (error) {
    console.error('Get loans error:', error);
    res.status(500).json({ error: 'Failed to get loans' });
  }
});

// Get single loan by ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const db = getDatabase();
    const loan = db.prepare(`
      SELECT la.*, u.first_name as applicant_first_name, u.last_name as applicant_last_name,
             u.email as applicant_email, u.phone as applicant_phone,
             o.first_name as officer_first_name, o.last_name as officer_last_name
      FROM loan_applications la
      LEFT JOIN users u ON la.applicant_id = u.id
      LEFT JOIN users o ON la.assigned_officer_id = o.id
      WHERE la.id = ?
    `).get(req.params.id);

    if (!loan) {
      return res.status(404).json({ error: 'Loan not found' });
    }

    // Check access permissions
    if (req.user.role === 'applicant' && loan.applicant_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Get status history
    const history = db.prepare(`
      SELECT lsh.*, u.first_name, u.last_name
      FROM loan_status_history lsh
      LEFT JOIN users u ON lsh.changed_by = u.id
      WHERE lsh.loan_id = ?
      ORDER BY lsh.created_at DESC
    `).all(req.params.id);

    res.json({
      id: loan.id,
      applicantId: loan.applicant_id,
      applicantName: `${loan.applicant_first_name} ${loan.applicant_last_name}`,
      applicantEmail: loan.applicant_email,
      applicantPhone: loan.applicant_phone,
      loanType: loan.loan_type,
      amount: loan.amount,
      termMonths: loan.term_months,
      interestRate: loan.interest_rate,
      purpose: loan.purpose,
      status: loan.status,
      assignedOfficerId: loan.assigned_officer_id,
      assignedOfficerName: loan.officer_first_name ? `${loan.officer_first_name} ${loan.officer_last_name}` : null,
      creditScore: loan.credit_score,
      monthlyIncome: loan.monthly_income,
      employmentStatus: loan.employment_status,
      employerName: loan.employer_name,
      rejectionReason: loan.rejection_reason,
      approvalNotes: loan.approval_notes,
      disbursementDate: loan.disbursement_date,
      createdAt: loan.created_at,
      updatedAt: loan.updated_at,
      statusHistory: history.map(h => ({
        id: h.id,
        previousStatus: h.previous_status,
        newStatus: h.new_status,
        changedBy: `${h.first_name} ${h.last_name}`,
        notes: h.notes,
        createdAt: h.created_at
      }))
    });
  } catch (error) {
    console.error('Get loan error:', error);
    res.status(500).json({ error: 'Failed to get loan' });
  }
});

// Create new loan application (applicants only)
router.post('/', authenticateToken, (req, res) => {
  try {
    const { loanType, amount, termMonths, purpose, monthlyIncome, employmentStatus, employerName } = req.body;

    if (!loanType || !amount || !termMonths) {
      return res.status(400).json({ error: 'Loan type, amount, and term are required' });
    }

    if (!['personal', 'home', 'auto'].includes(loanType)) {
      return res.status(400).json({ error: 'Invalid loan type. Must be personal, home, or auto' });
    }

    const db = getDatabase();
    const loanId = uuidv4();

    // Calculate interest rate based on loan type
    const interestRates = { personal: 12.5, home: 7.5, auto: 9.0 };
    const interestRate = interestRates[loanType];

    db.prepare(`
      INSERT INTO loan_applications (
        id, applicant_id, loan_type, amount, term_months, interest_rate, purpose,
        monthly_income, employment_status, employer_name, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'submitted')
    `).run(
      loanId, req.user.id, loanType, amount, termMonths, interestRate,
      purpose || null, monthlyIncome || null, employmentStatus || null, employerName || null
    );

    // Add status history entry
    const historyId = uuidv4();
    db.prepare(`
      INSERT INTO loan_status_history (id, loan_id, previous_status, new_status, changed_by, notes)
      VALUES (?, ?, NULL, 'submitted', ?, 'Application submitted')
    `).run(historyId, loanId, req.user.id);

    res.status(201).json({
      message: 'Loan application submitted successfully',
      loanId,
      status: 'submitted'
    });
  } catch (error) {
    console.error('Create loan error:', error);
    res.status(500).json({ error: 'Failed to create loan application' });
  }
});

// Update loan status (loan officers and admins only)
router.put('/:id/status', authenticateToken, requireRole('loan_officer', 'admin'), (req, res) => {
  try {
    const { status, notes, rejectionReason, creditScore } = req.body;
    const validStatuses = ['submitted', 'under_review', 'credit_check', 'approved', 'rejected', 'disbursed'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const db = getDatabase();
    const loan = db.prepare('SELECT * FROM loan_applications WHERE id = ?').get(req.params.id);

    if (!loan) {
      return res.status(404).json({ error: 'Loan not found' });
    }

    // Update loan
    const updateFields = ['status = ?', 'updated_at = CURRENT_TIMESTAMP'];
    const updateValues = [status];

    if (status === 'rejected' && rejectionReason) {
      updateFields.push('rejection_reason = ?');
      updateValues.push(rejectionReason);
    }

    if (status === 'approved' && notes) {
      updateFields.push('approval_notes = ?');
      updateValues.push(notes);
    }

    if (creditScore) {
      updateFields.push('credit_score = ?');
      updateValues.push(creditScore);
    }

    if (status === 'disbursed') {
      updateFields.push('disbursement_date = CURRENT_TIMESTAMP');
    }

    // Assign officer if not already assigned
    if (!loan.assigned_officer_id) {
      updateFields.push('assigned_officer_id = ?');
      updateValues.push(req.user.id);
    }

    updateValues.push(req.params.id);

    db.prepare(`
      UPDATE loan_applications SET ${updateFields.join(', ')} WHERE id = ?
    `).run(...updateValues);

    // Add status history entry
    const historyId = uuidv4();
    db.prepare(`
      INSERT INTO loan_status_history (id, loan_id, previous_status, new_status, changed_by, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(historyId, req.params.id, loan.status, status, req.user.id, notes || null);

    res.json({
      message: 'Loan status updated successfully',
      previousStatus: loan.status,
      newStatus: status
    });
  } catch (error) {
    console.error('Update loan status error:', error);
    res.status(500).json({ error: 'Failed to update loan status' });
  }
});

// Assign loan to officer (admins only)
router.put('/:id/assign', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { officerId } = req.body;

    if (!officerId) {
      return res.status(400).json({ error: 'Officer ID is required' });
    }

    const db = getDatabase();
    
    // Verify officer exists and has correct role
    const officer = db.prepare('SELECT id, role FROM users WHERE id = ?').get(officerId);
    if (!officer || officer.role !== 'loan_officer') {
      return res.status(400).json({ error: 'Invalid loan officer' });
    }

    const loan = db.prepare('SELECT * FROM loan_applications WHERE id = ?').get(req.params.id);
    if (!loan) {
      return res.status(404).json({ error: 'Loan not found' });
    }

    db.prepare(`
      UPDATE loan_applications SET assigned_officer_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
    `).run(officerId, req.params.id);

    res.json({ message: 'Loan assigned successfully' });
  } catch (error) {
    console.error('Assign loan error:', error);
    res.status(500).json({ error: 'Failed to assign loan' });
  }
});

// Get loan statistics (admins and loan officers)
router.get('/stats/summary', authenticateToken, requireRole('loan_officer', 'admin'), (req, res) => {
  try {
    const db = getDatabase();

    const stats = {
      total: db.prepare('SELECT COUNT(*) as count FROM loan_applications').get().count,
      byStatus: {},
      byType: {},
      totalAmount: db.prepare('SELECT SUM(amount) as total FROM loan_applications').get().total || 0,
      approvedAmount: db.prepare("SELECT SUM(amount) as total FROM loan_applications WHERE status = 'approved' OR status = 'disbursed'").get().total || 0
    };

    // Count by status
    const statusCounts = db.prepare(`
      SELECT status, COUNT(*) as count FROM loan_applications GROUP BY status
    `).all();
    statusCounts.forEach(s => { stats.byStatus[s.status] = s.count; });

    // Count by type
    const typeCounts = db.prepare(`
      SELECT loan_type, COUNT(*) as count FROM loan_applications GROUP BY loan_type
    `).all();
    typeCounts.forEach(t => { stats.byType[t.loan_type] = t.count; });

    res.json(stats);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get statistics' });
  }
});

module.exports = router;
