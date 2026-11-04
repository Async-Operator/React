import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="flex justify-between px-8 py-6 bg-green-900">

        <h2 className="font-bold text-3xl">Sheryians</h2>

        <div className="flex gap-8 text-2xl">
            <Link to="/">Home</Link>
            <Link to="/Product">Product</Link>
            <Link to="/About">About</Link>
        </div>

    </div>
  )
}

export default Navbar