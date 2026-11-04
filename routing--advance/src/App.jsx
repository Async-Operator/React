import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Men from './pages/Men'
import { Routes,Route } from 'react-router-dom'
import Notfound from './pages/Notfound'
import Women from './pages/Women'

const App = () => {
    return (
        <div className="min-h-screen flex flex-col bg-black text-white">
            <Navbar/>
                <Routes>
                    <Route path='/' element={<Home/>}>Home</Route>
                    <Route path='/About' element={<About/>}>About</Route>
                    <Route path='/Product' element={<Product/>}> 
                        <Route path='Men' element={<Men/>}></Route>
                        <Route path='Women' element={<Women/>}></Route>
                    </Route>

                    <Route path='*' element={<Notfound/>}/>
                </Routes>
            <Footer/>
        </div>  
    )
}

export default App