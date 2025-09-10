const express = require('express');
const router = express.Router();

// Get monthly planning data
router.get('/monthly-planning', async (req, res) => {
  try {
    // For demo, static data returned
    const data = {
      monthlyIncome: 45000,
      fixedExpenses: 35000,
      surplusInvestment: 8000,
      emergencyFund: 2000,
    };
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Post goal setting data and calculate SIP
router.post('/goal-setting', async (req, res) => {
  try {
    const { goalName, years, amountNeeded } = req.body;

    // Calculate monthly SIP using a simple formula (for demo)
    // SIP = P / [((1 + r)^n - 1) / (r * (1 + r)^n)]
    // Assuming r = 12% annual return (1% monthly), n = years * 12
    const r = 0.01;
    const n = years * 12;
    const sip = amountNeeded / (((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n))));

    // Suggested equity funds (static for demo)
    const suggestedFunds = [
      { name: 'Equity Fund A', risk: 'High' },
      { name: 'Equity Fund B', risk: 'Medium' },
    ];

    // Projected portfolio value after n months
    const projectedValue = sip * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

    res.json({
      goalName,
      years,
      amountNeeded,
      monthlySIP: Math.round(sip),
      suggestedFunds,
      projectedValue: Math.round(projectedValue),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
