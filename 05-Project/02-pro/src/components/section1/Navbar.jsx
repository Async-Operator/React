import Company from "./Company"
import Platform from "./Platform"
import Solutions from "./Solutions"

const Navbar = () => {
    return (
        <div className=" bg-[#f2f0f053] flex items-center justify-between h-19 p-8 sticky top-0">
            <div className="flex gap-3">
                <i class="fi fi-rs-webhook text-4xl"></i>
                <h2 className="text-3xl font-serif">
                    DrawKart
                </h2>
            </div>

            <div> 
                <ul className="flex list-none gap-8 font-serif text-sm  ">

                    <li className="relative group">
                    <div className="hover:bg-gray-200 p-2 rounded cursor-pointer">
                        PLATFORM
                        <i className="fi fi-rr-angle-small-down ml-1"></i>
                    </div>

                    <div className="hidden group-hover:block">
                        <Platform />
                    </div>
                    </li>  

                    <li className=" hover:bg-gray-200 p-2 rounded cursor-pointer ">SOLUTIONS <i className="fi fi-rr-angle-small-down"></i></li>
                    <li className=" hover:bg-gray-200 p-2 rounded cursor-pointer">PRICING</li>
                    <li className=" hover:bg-gray-200 p-2 rounded cursor-pointer">TOUR</li>
                    <li className=" hover:bg-gray-200 p-2 rounded cursor-pointer">COMPANY <span><i class="fi fi-rr-angle-small-down"></i></span></li>
                </ul>
            </div>

            <div className="flex gap-2">
                <button className="border rounded px-5 py-1">
                    Login
                </button>
                <button className="border rounded px-5 py-1 bg-black text-white ">
                    Get Started
                </button>
            </div>

        </div>
    )
}

export default Navbar