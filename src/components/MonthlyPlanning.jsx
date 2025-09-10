import { useState } from 'react';

const MonthlyPlanning = () => {
  const [income, setIncome] = useState('');
  const [expenses, setExpenses] = useState('');
  const [surplus, setSurplus] = useState(null);
  const [emergencyFund, setEmergencyFund] = useState(null);

  const calculateValues = () => {
    const incomeNum = parseFloat(income);
    const expensesNum = parseFloat(expenses);
    if (isNaN(incomeNum) || isNaN(expensesNum)) {
      alert('Please enter valid numbers for income and expenses.');
      return;
    }
    const surplusValue = incomeNum - expensesNum;
    const emergencyValue = expensesNum * 0.2; // 20% of expenses as emergency fund
    setSurplus(surplusValue);
    setEmergencyFund(emergencyValue);
  };

  return (
    <div>
      <h2>Monthly Planning</h2>
      <div>
        <label>
          Monthly Income: ₹
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder="Enter your monthly income"
          />
        </label>
      </div>
      <div>
        <label>
          Fixed Expenses: ₹
          <input
            type="number"
            value={expenses}
            onChange={(e) => setExpenses(e.target.value)}
            placeholder="Enter your fixed expenses"
          />
        </label>
      </div>
      <button onClick={calculateValues}>Calculate</button>
      {surplus !== null && emergencyFund !== null && (
        <div>
          <p>Surplus for Investment: ₹{surplus}</p>
          <p>Emergency Fund Maintenance: ₹{emergencyFund}</p>
        </div>
      )}
    </div>
  );
};

export default MonthlyPlanning;
