import { useEffect } from "react"
import { useState } from "react"

const App = () => {

    // function Random(){
    //     const a = Math.random();
    //     console.log(a);
    // }
    // Random()      => this code run every time whenever we render the components 
    //                  that's why we use useEffect 

    const [b, setB] = useState(0)
    const [a, setA] = useState(0)

    useEffect(()=>{
        console.log("a wala useffect chal gaya.....");
    },[a])

    useEffect(()=>{
        console.log("b wala useffect chal gaya.....");
    },[b])

    return (
        <div>
            <h1>a is {a}</h1>
            <h1>b is {b}</h1>

            <button onClick={()=>{
                setA(a+1);
            }}>
                click a
            </button>

            <button onClick={()=>{
                setB(b+1);
            }}>
                click b
            </button>
        </div>
    )
}

export default App