import { Link, Outlet } from "react-router-dom"

const Product = () => {
    return (
        <div className="flex flex-col justify-center items-center p-5 gap-5">

            <div className="flex gap-5">
                <Link
                    className="border px-5 py-2 bg-blue-300 text-black font-bold rounded"
                    to="/Product/Men">
                    Men's
                </Link>

                <Link
                    className="border px-5 py-2 bg-blue-300 text-black font-bold rounded"
                    to="/Product/Women">
                    Women's
                </Link>
            </div>

            <Outlet />

        </div>
    )
}

export default Product