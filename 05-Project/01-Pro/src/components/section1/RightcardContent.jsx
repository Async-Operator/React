
const RightcardContent = (props) => {
    return (
        <div className="h-full w-1/3 rounded-4xl overflow-hidden relative shrink-0">
            <img src={props.img} alt=""  className="h-full w-full object-cover "/>
            <div className="absolute h-full w-full top-0 left-0 p-6 flex flex-col justify-between">
                <h2 className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-2xl font-bold text-black">{props.id+1}</h2>
                <div>
                    <p className="text-white mb-10 leading-relaxed">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa quam id corrupti. Et, perspiciatis doloribus!</p>
                    <div className="flex justify-between">
                        <button className="bg-blue-700 text-white font-medium px-8 py-2 rounded-full cursor-pointer">{props.tag}</button>
                        <button className="bg-blue-700 text-white font-medium cursor-pointer px-3 py-2 rounded-full"><i className="ri-arrow-right-line"></i></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightcardContent