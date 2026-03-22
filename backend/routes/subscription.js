const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const crypto = require('crypto');

// @route POST /api/subscriptions/upgrade
// @desc Upgrade subscription plan (Mock Endpoint)
// @access Private (Employers & Admins only)
router.post('/upgrade', authenticateToken, authorizeRoles('Employer', 'Admin'), async (req, res) => {
  try {
    const { plan, amount } = req.body;

    if (!['Basic', 'Pro', 'Enterprise'].includes(plan)) {
      return res.status(400).json({ message: 'Invalid subscription plan provided.' });
    }

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid transaction amount.' });
    }

    // Generate a mock transaction ID
    const mockTransactionId = 'TXN-' + crypto.randomBytes(8).toString('hex').toUpperCase();

    // Create a new transaction log in the database
    const transaction = new Transaction({
      employer: req.user._id,
      plan: plan,
      amount: amount,
      currency: 'USD',
      status: 'Success',
      transactionId: mockTransactionId
    });

    await transaction.save();

    res.status(200).json({
      message: `Successfully upgraded to ${plan} plan.`,
      transaction: {
        id: transaction.transactionId,
        plan: transaction.plan,
        amount: transaction.amount,
        status: transaction.status,
        date: transaction.createdAt
      }
    });

  } catch (err) {
    console.error('Subscription upgrade error:', err);
    res.status(500).json({ message: 'Server error while processing subscription upgrade.' });
  }
});

module.exports = router;
