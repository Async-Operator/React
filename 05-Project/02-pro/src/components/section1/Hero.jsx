
const Hero = () => {
  return (
    <div className="h-full w-full flex flex-col justify-start items-center gap-8">
        <h4 className="border mt-10 border-dotted px-2 font-serif ">
            AI NATIVE SALES PLATFORM
        </h4>
        <h1 className="text-7xl text-center font-black leading-20">
            YOUR SALES TOOLS ARE <br /> 
            GUESSING.REEVO ACTUALLY <br /> 
            KNOWS.
        </h1>
        <p className="font-bold text-center leading-normal text-2xl">
            Reevo runs your whole sales motion on everything your team knows. <br /> 
            It learns from every deal – so every rep closes like your best one.
        </p>
        <div className="flex gap-5 items-center justify-center">

            <button className="border p-2 rounded w-50 text-xl">
                Get started
            </button>
            <button className="bg-black text-white text-xl p-2 rounded w-50">
                See Reevo
            </button>

        </div>
    </div>
  )
}

export default Hero