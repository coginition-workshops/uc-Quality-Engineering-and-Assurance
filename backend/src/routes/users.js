const express = require('express');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { getDatabase } = require('../database/init');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get all users (admin only)
router.get('/', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const db = getDatabase();
    const users = db.prepare(`
      SELECT id, email, first_name, last_name, role, phone, address, created_at
      FROM users ORDER BY created_at DESC
    `).all();

    res.json(users.map(user => ({
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
      phone: user.phone,
      address: user.address,
      createdAt: user.created_at
    })));
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to get users' });
  }
});

// Get loan officers (admin and loan officers)
router.get('/officers', authenticateToken, requireRole('admin', 'loan_officer'), (req, res) => {
  try {
    const db = getDatabase();
    const officers = db.prepare(`
      SELECT id, email, first_name, last_name, created_at
      FROM users WHERE role = 'loan_officer' ORDER BY first_name
    `).all();

    res.json(officers.map(officer => ({
      id: officer.id,
      email: officer.email,
      firstName: officer.first_name,
      lastName: officer.last_name,
      createdAt: officer.created_at
    })));
  } catch (error) {
    console.error('Get officers error:', error);
    res.status(500).json({ error: 'Failed to get loan officers' });
  }
});

// Get single user (admin only)
router.get('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const db = getDatabase();
    const user = db.prepare(`
      SELECT id, email, first_name, last_name, role, phone, address, created_at
      FROM users WHERE id = ?
    `).get(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
      phone: user.phone,
      address: user.address,
      createdAt: user.created_at
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
});

// Create user (admin only - can create loan officers)
router.post('/', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { email, password, firstName, lastName, role, phone, address } = req.body;

    if (!email || !password || !firstName || !lastName || !role) {
      return res.status(400).json({ error: 'Email, password, first name, last name, and role are required' });
    }

    if (!['applicant', 'loan_officer', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const db = getDatabase();
    
    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const userId = uuidv4();

    db.prepare(`
      INSERT INTO users (id, email, password, first_name, last_name, role, phone, address)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(userId, email, hashedPassword, firstName, lastName, role, phone || null, address || null);

    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: userId,
        email,
        firstName,
        lastName,
        role
      }
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Update user role (admin only)
router.put('/:id/role', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { role } = req.body;

    if (!role || !['applicant', 'loan_officer', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const db = getDatabase();
    const user = db.prepare('SELECT id FROM users WHERE id = ?').get(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    db.prepare('UPDATE users SET role = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .run(role, req.params.id);

    res.json({ message: 'User role updated successfully' });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
});

// Delete user (admin only)
router.delete('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const db = getDatabase();
    const user = db.prepare('SELECT id FROM users WHERE id = ?').get(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Don't allow deleting yourself
    if (user.id === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

module.exports = router;
