import { useState } from 'react';

const GoalSetting = () => {
  const [goal, setGoal] = useState({
    name: '',
    years: '',
    amount: '',
  });
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Calculate SIP locally for demo
    const r = 0.01; // 1% monthly
    const n = parseInt(goal.years) * 12;
    const sip = parseInt(goal.amount) / (((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n))));
    const projected = sip * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

    setResult({
      monthlySIP: Math.round(sip),
      suggestedFunds: [
        { name: 'Equity Fund A', risk: 'High' },
        { name: 'Equity Fund B', risk: 'Medium' },
      ],
      projectedValue: Math.round(projected),
    });
  };

  return (
    <div>
      <h2>Goal Setting</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter goal name (e.g., Child's education)"
          value={goal.name}
          onChange={(e) => setGoal({ ...goal, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Enter number of years"
          value={goal.years}
          onChange={(e) => setGoal({ ...goal, years: e.target.value })}
        />
        <input
          type="number"
          placeholder="Enter amount needed in rupees"
          value={goal.amount}
          onChange={(e) => setGoal({ ...goal, amount: e.target.value })}
        />
        <button type="submit">Calculate</button>
      </form>
      {result && (
        <div>
          <p>Monthly SIP: ₹{result.monthlySIP}</p>
          <p>Suggested Funds: {result.suggestedFunds.map(f => f.name).join(', ')}</p>
          <p>Projected Value: ₹{result.projectedValue}</p>
        </div>
      )}
    </div>
  );
};

export default GoalSetting;
