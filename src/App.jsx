import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, decrementByAmount, reset, toggleTheme, incrementAsync, decrementAsync, undo, redo, clearMilestone } from './features/counterSlice';
import { Sun, Moon, Plus, Minus, RotateCcw } from 'lucide-react';
import QuoteComponent from './components/Quote'; 
import Emoji from './components/Emoji';
import './App.css';

function App() {
  const count = useSelector((state) => state.counter.value);
  const theme = useSelector((state) => state.counter.theme);
  const history = useSelector((state) => state.counter.history);
  const status = useSelector((state) => state.counter.status);
  const past = useSelector((state) => state.counter.past);
  const future = useSelector((state) => state.counter.future);
  const milestone = useSelector((state) => state.counter.milestone);

  const dispatch = useDispatch();
  const [amount, setAmount] = useState(0);

  // Hide Emoji after 2.5s
  React.useEffect(() => {
    if (milestone) {
      const t = setTimeout(() => dispatch(clearMilestone()), 2500);
      return () => clearTimeout(t);
    }
  }, [milestone, dispatch]);

  return (
    <div className={`app ${theme}`}>
      <Emoji milestone={milestone} />
      <div className="card">
        <h1 className="title">Counter: {count}</h1>
        {count >= 10 && <div className="banner">You reached double digits!</div>}

        <div className="btn-group">
          <button className="btn primary" onClick={() => dispatch(increment())}>
            <Plus size={18}/> Increment
          </button>
          <button className="btn danger" onClick={() => dispatch(decrement())}>
            <Minus size={18}/> Decrement
          </button>
          <button className="btn reset" onClick={() => dispatch(reset())}>
            <RotateCcw size={18}/> Reset
          </button>
        </div>
        <div className="btn-group" style={{ marginTop: 8 }}>
          <button className="btn outline" onClick={() => dispatch(undo())} disabled={past.length === 0}>
            Undo
          </button>
          <button className="btn outline" onClick={() => dispatch(redo())} disabled={future.length === 0}>
            Redo
          </button>
        </div>

        <div className="input-group">
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(Number(e.target.value))} 
            placeholder="Enter amount"
          />
          <button className="btn secondary" onClick={() => dispatch(incrementByAmount(amount))}>
            Add {amount}
          </button>
          <button className="btn secondary" onClick={() => dispatch(incrementAsync(amount))} disabled={status === 'loading'}>
            {status === 'loading' ? "Loading..." : "Add Async"}
          </button>
        </div>
        <div className="input-group" style={{ marginTop: 8 }}>
          <button className="btn secondary" onClick={() => dispatch(decrementByAmount(amount))}>
            Subtract {amount}
          </button>
          <button className="btn secondary" onClick={() => dispatch(decrementAsync(amount))} disabled={status === 'loading'}>
            {status === 'loading' ? "Loading..." : "Subtract Async"}
          </button>
        </div>

        <div className="theme-toggle">
          <button className="btn outline" onClick={() => dispatch(toggleTheme())}>
            {theme === 'light' ? <Moon size={18}/> : <Sun size={18}/> }
            Switch Theme
          </button>
        </div>
      </div>

      <div className="card">
        <h2>Action History</h2>
        <ul className="history">
          {history.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
      </div>

      {/* Use your QuoteComponent and pass the counter as a prop */}
      <div className="card">
        <QuoteComponent count={count} />
      </div>
    </div>
  );
}

export default App;
