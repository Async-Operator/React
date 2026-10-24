import { useState } from "react";


const App = () => {
 
    const [result , setResult] = useState(0);

    const sum = () =>{
        const a = Number(document.getElementById("one").value);
        const b = Number(document.getElementById("two").value);

        setResult(a + b);

    }




  return (
    <div className="h-screen w-full bg-gray-100 flex items-center justify-center">

        <div className="border-2 flex flex-col justify-center items-center gap-10 h-120 w-100 rounded-xl">
            <h1 className="text-2xl">SUM OF TWO NUMBER </h1>
            <input className="max-w-70 rounded px-4 py-2 border-2 border-black text-black outline-0" type="number" id="one" placeholder="Enter 1st num" />

            <input className="max-w-70  rounded px-4 py-2 border-2 border-black text-black outline-0" type="number" id="two" placeholder="Enter 2nd num" />

            <div className="flex gap-4 h-13 max-w-70 p-1">
                <button className="bg-green-600 text-white cursor-pointer rounded w-25 text-xl" onClick={sum}>SUM</button>

                <h2 id="result" className="cursor-pointer rounded w-25 bg-red-400 text-center p-2 text-xl">{result}</h2>
            </div>

        </div>

    </div>
  )
}

export default App


//In React, we use "useState" to update the UI dynamically when data changes
