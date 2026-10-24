
const App = () => {

    const submithandler = (e) =>{
        e.preventDefault();
        console.log("Form Submitted");
    }

    return (
        <div>
            <form onSubmit={(e)=>{
                submithandler(e)
            }}>
                <input type="text" placeholder='Enter your name...'/> 
                <button>SUBMIT</button>
            </form>
        </div>
    )
}

export default App


 