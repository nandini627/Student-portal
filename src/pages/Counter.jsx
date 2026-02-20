import { useState } from 'react';
import './Counter.css';

function Counter() {
    const [value, setValue] = useState(0);

    const increment = () => setValue((v) => v + 1);
    const decrement = () => setValue((v) => (v > 0 ? v - 1 : 0));
    const reset = () => setValue(0);

    return (
        <div className="counter-container">
            <div className="counter-card">
                <h2 className="counter-heading">🔢 Counter</h2>
                <p className="counter-subtext">Click buttons to change the value</p>

                <div className={`counter-value ${value === 0 ? 'zero' : 'positive'}`}>
                    {value}
                </div>

                <p className="counter-status-label">
                    {value === 0 ? '⚠️ Value is at minimum (0)' : `✅ Current value: ${value}`}
                </p>

                <div className="counter-buttons">
                    <button className="btn btn-decrement" onClick={decrement} disabled={value === 0}>
                        − Decrement
                    </button>
                    <button className="btn btn-reset" onClick={reset}>
                        ↺ Reset
                    </button>
                    <button className="btn btn-increment" onClick={increment}>
                        + Increment
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Counter;
