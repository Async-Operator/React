import axios from 'axios'
import { useState  } from 'react'
const App = () => {

    // async function fetchData(){
    //     const response = await fetch('https://dummyjson.com/users/5')
    //     console.log(response);
    // }

    // const fetchData = async () =>{
    //     const response = await fetch('https://jsonplaceholder.typicode.com/users/')
    //     console.log(response);
    //     const data = await response.json()
    //     console.log(data);
    // }

    const [data, setdata] = useState([])


    const fetchData = async () =>{
        const response = await axios.get('https://picsum.photos/v2/list')
        setdata(response.data)
        console.log(response.data);
    }

    return (
        <div id='main'>
            <button onClick={fetchData}>Get Data </button>
            <div>
                {data.map((elem,idx)=>{
                    return <h3>  hello {elem.author}{idx}</h3>
                })}
            </div>
        </div>
    )
}

export default App