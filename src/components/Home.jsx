const Home = ({ onShowLogin, onShowSignup, onGoToDashboard, isLoggedIn }) => {
  return (
    <div>
      <h1>Welcome to Territory Finance</h1>
      <p>Your personal finance management tool.</p>
      {isLoggedIn ? (
        <button onClick={onGoToDashboard}>Go to Dashboard</button>
      ) : (
        <div>
          <button onClick={onShowLogin}>Login</button>
          <button onClick={onShowSignup}>Signup</button>
        </div>
      )}
    </div>
  );
};

export default Home;
