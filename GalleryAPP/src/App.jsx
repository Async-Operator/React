import axios from 'axios'
import { useEffect, useState } from 'react';
const App = () => {
    const [data, setData] = useState([])
    const [Page, setPage] = useState(1)

    async function getData(){
        const response = await axios.get(`https://picsum.photos/v2/list?page=${Page}&limit=5`)
        setData(response.data)
    }

    useEffect(()=>{
        getData();
    },[Page])

    return (
        <div className="min-h-screen w-full p-5">
            <h1 className='bg-red-500 p-5 w-25 text-center text-5xl rounded'>{Page}</h1>
            
            <div className="h-[90%] flex flex-wrap m-10 gap-5">

                {data.length > 0 ? (
                    data.map(function (elem) {
                        return (
                            <a
                                key={elem.id}
                                href={elem.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <img
                                    src={elem.download_url}
                                    alt={`Photo by ${elem.author}`}
                                    className="h-50 w-50 rounded-xl object-cover"
                                />
                            </a>
                        );
                    })
                ) : (
                    <div className="flex justify-center items-center w-full">
                        <h1 className="text-4xl">Loading...</h1>
                    </div>
                )}

            </div>


            <div className='flex justify-center gap-5'>
                <button 
                className='bg-amber-400 text-black text-2xl px-8 py-3 rounded cursor-pointer active:scale-95' onClick={()=>{
                    if(Page>1){
                        setPage(Page-1)
                    }
                }}>
                    Prev
                </button>

                <button 
                className='bg-amber-400 text-black text-2xl px-8 py-3 rounded cursor-pointer active:scale-95' onClick={()=>{
                    setPage(Page+1)
                }}>
                    Next
                </button>

            </div>
            
        </div>
    )
}

export default App