
const LeftContent = () => {
    return (
        <div className="w-1/2">
            <div className="flex flex-col gap-10 h-[80vh] pl-15 pt-5">
                <h1 className="text-5xl font-bold leading-14">E-com market is expected to exceed <span className="text-yellow-500 rounded-2xl ">$300B</span> in 2027</h1>
                <p className="leading-loose px-8">In india MSME contribution to sale in expected to grow between 60-70% annually to reach $800B by FY 2027 Lorem ipsum dolor sit, amet consectetur adipisicing elit. Optio, voluptatibus!</p>
                <div className=" flex justify-between gap-5 ">
                    <div className="bg-[#4965F5] flex flex-col  justify-center items-start h-50 w-1/2 rounded-3xl p-10 relative">
                        <h1 className="text-5xl font-bold mb-5 text-white">26.7%</h1>
                        <p className="text-white ">Expected annual growth of eCom market size</p>
                        <div className="absolute top-0 left-10/13 bg-white h-20 w-20 rounded-full flex items-center justify-center border">
                            <i class="ri-arrow-right-up-line"></i>
                        </div>
                    </div>
                    <div className="bg-[#C5F65A] flex flex-col  justify-center items-start rounded-3xl h-50 w-1/2 p-10">
                        <h1 className="text-5xl font-bold mb-5">25%</h1>
                        <p>E-com share of the organised retail in 2020</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LeftContent