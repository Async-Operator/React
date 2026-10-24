
import { useState } from "react";

const App = () => {
    const [val, setVal] = useState(0);

    function increase() {
        setVal((prev) => prev + 1);
    }

    function decrease() {
        setVal((prev) => prev - 1);
    }

    function reset() {
        setVal(0);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
            <div className="w-full max-w-sm rounded-3xl border border-slate-700 bg-slate-900 p-8 text-center shadow-2xl">

                <h1 className="mb-2 text-3xl font-bold text-white">
                    Counter App
                </h1>

                <p className="mb-8 text-sm text-slate-400">
                    Simple state management with React
                </p>

            
                <div className="mb-8 rounded-2xl border border-slate-700 bg-slate-800 p-8">
                    <p className="mb-2 text-sm text-slate-400">
                        Current Value
                    </p>

                    <h2 className="text-6xl font-bold text-cyan-400 tabular-nums">
                        {val}
                    </h2>

                    <p className="mt-3 text-xs text-slate-500">
                        {val > 0 ? "Positive number" : val < 0 ? "Negative number" : "Zero"}
                    </p>
                </div>

            
                <div className="grid grid-cols-2 gap-3">
                <button onClick={increase} className="rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-600 active:scale-95">
                    + Increase
                </button>

                <button onClick={decrease} className="rounded-xl bg-rose-500 px-4 py-3 font-semibold text-white transition hover:bg-rose-600 active:scale-95">
                    − Decrease
                </button>

                <button onClick={reset} className="col-span-2 rounded-xl border border-slate-600 px-4 py-3 font-semibold text-slate-200 transition hover:bg-slate-800 active:scale-95">
                    ↻ Reset Counter
                </button>
                </div>

                <p className="mt-6 text-xs text-slate-500">
                    Built with React useState
                </p>

            </div>
        </div>
    );
};

export default App;


// Why resetting to the same value may not trigger a re-render

/* React compares the new state with the current state using Object.is(). If both values are identical, React can skip rendering the component because there is no state change to reflect in the UI.

For example, when val is already 0, calling setVal(0) does not change the state, so React can skip the re-render.

If val is 5 or -3, calling setVal(0) changes the state, and React updates the UI accordingly. */


// const [user, setUser] = useState({
//     name: "Alex",
//     age: 22
// });

// function increaseAge() {
//     setUser(prev => ({
//         ...prev,
//         age: prev.age + 1
//     }));
// }


// How it works
// 1. prev represents the previous state object.
// 2. ...prev copies all existing properties into a new object.
// 3. age: prev.age + 1 increases the age by one.
// 4. setUser() updates the state, triggering a re-render when the state changes.
// Where to use it:
//    When the new state depends on the previous state, such as incrementing a user's age, updating a score, or changing one //  property while preserving the others.



// const [num, setNum] = useState({
//     user: "Sarthak",
//     age: 22
// });

// const btnClicked = () => {
//     const newNum = { ...num };
//     newNum.user = "Aman";
//     setNum(newNum);
// };



// How it works
// 1. { ...num } creates a shallow copy of the current object.
// 2. newNum.user = "Aman" changes the copied object's user property.
// 3. setNum(newNum) updates the state.
// Where to use it: 
// This approach works when you want to create a copy first and then modify its properties before updating state. However, it is more verbose than using the updater function.

// batch update : 

// const [count, setCount] = useState(0);

// function handleClick() {
//     setCount(count + 1);
//     setCount(count + 1);
//     setCount(count + 1);
// }   

// You might expect the count to increase from 0 to 3. But it increases only to 1. becoz All three calls use the same count value from the current render, which is 0.



// correct version of increasing by 3

// const [count, setCount] = useState(0);

// function handleClick() {
//     setCount(prev => prev + 1);
//     setCount(prev => prev + 1);
//     setCount(prev => prev + 1);
// }
