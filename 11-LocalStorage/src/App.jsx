
const App = () => {
    // for clearing local storage we use : localStorage.clear()

    const user = {
        name : "Pratik",
        age : 18,
        location : "odisha"
    }    

    localStorage.setItem('user' , JSON.stringify(user))
    
    const usera = JSON.parse(localStorage.getItem('user'))
    console.log(usera);
    return (
        <div>App</div>
    )
}

export default App