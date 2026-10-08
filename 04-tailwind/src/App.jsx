
const App = () => {
return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-100">
        <div className="w-125 h-100 rounded-xl bg-gray-800 p-10 shadow-xl">
            
            <form className="flex flex-col  gap-10">
                <h1 className="text-center text-3xl font-bold text-white">
                    Login
                </h1>

                <input
                    className="rounded-md bg-gray-700 p-3 text-white outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500"
                    type="text"
                    placeholder="Enter Username"
                />

                <input
                    className="rounded-md bg-gray-700 p-3 text-white outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500"
                    type="password"
                    placeholder="Enter Password"
                />

                <button
                    type="submit"
                    className="w-50 rounded-md bg-blue-500 p-3 font-semibold text-white transition hover:bg-blue-600 ml-25"
                >
                    Login
                </button>
            </form>
            
        </div>
    </div>
);
};

export default App;