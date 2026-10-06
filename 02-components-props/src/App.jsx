import Card from "./components/card"
import Navbar from "./components/navbar"
import Footer from "./components/footer"

const App = () => {
  return (
    <>
    <Navbar/>
    <div id="parent">
        <Card user='Pratik Verma' role='Frontend Engineer' company='Google'/>
        <Card user='Sarthak Sharma' role='Backend Engineer' company='Microsoft'/>
        <Card user='Raju Bhai' role='Forward Deploy Engineer' company='Zomato'/>
        <Card user='Gopu Singh' role='Fullstack Generalist' company='Swiggy'/>
    </div>
    <Footer/>
    </>
  )
}

export default App