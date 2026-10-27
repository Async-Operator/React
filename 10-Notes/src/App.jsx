import { useState } from "react";

const App = () => {

    const [title, setTitle] = useState("")
    const [details, setDetails] = useState('')

    const [task, setTask] = useState(()=>{
        return JSON.parse(localStorage.getItem("Task")||[])
    })


    const submithandler = (e)=>{
        e.preventDefault()

        const copyTask = [...task];

        copyTask.push({title,details})
        setTask(copyTask)

        

        setDetails("")
        setTitle("")
        localStorage.setItem("Task",JSON.stringify(copyTask))
    }


    const deletenote = (idx) =>{
        const copyTask = [...task];
        copyTask.splice(idx,1)
        setTask(copyTask)
        localStorage.setItem("Task", JSON.stringify(copyTask));

    }

    


return (
    <div className='h-screen lg:flex bg-gray-700 text-white'>

        <form 
        onSubmit={(e)=>{
            submithandler(e)
        }}  
        className='flex gap-4 lg:w-1/2 p-10 flex-col items-start'>

        <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>

        {/* PEHLA INPUT FOR HEADING */}
        <input
            type="text"
            placeholder='Enter Notes Heading'
            value={title}
            className='px-5 w-full font-medium py-2 border-2 outline-none rounded '
            onChange={(e)=>{
                setTitle(e.target.value)
            }}
        />

        {/* DETAILED VALA INPUT  */}
        <textarea
            type="text"
            value={details}
            className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none  rounded '
            placeholder='Write Details here'
            onChange={(e)=>{
                setDetails(e.target.value)
            }}
            
        />

        <button className='bg-blue-400 active:bg-blue-200 font-bold w-full outline-none text-white px-5 py-2 rounded'>
            Add Note
        </button>

        </form>
        <div className='lg:w-1/2 lg:border-l-2  p-10'>
            <h1 className='text-4xl font-bold'>Recent Notes</h1>
                <div className='flex flex-wrap items-start  justify-start gap-5 mt-6 h-[90%] overflow-auto'>
                    {task.map(function(elem,idx){
                        return <div key={idx} className= "flex flex-col justify-between items-start relative h-52 w-40 rounded-xl p-4 bg-white">
                            <div className="text-black">
                                <h3 className="text-2xl mb-3 font-bold text-black">{elem.title}</h3>
                                <p className="text-gray-600">{elem.details}</p>
                            </div>
                            <button onClick={()=>{
                                deletenote(idx)
                            }} className=" bg-red-500 rounded font-bold text-xs w-full py-2 cursor-pointer active:scale-97">Delete</button>
                        </div>
                    })}
                </div>
        </div>
    </div>
  )
}

export default App