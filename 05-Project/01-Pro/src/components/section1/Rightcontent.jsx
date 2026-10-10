import RightcardContent from "./RightcardContent"

const Rightcontent = (props) => {
    return (
        <div id="cards" className=" flex h-full overflow-x-auto flex-nowrap gap-10 w-2/3 p-3">
            {props.users.map(function(elem,idx){

                return <RightcardContent key={idx} id={idx} img={elem.img} tag={elem.tag} />
            })}
        </div>
    )
}

export default Rightcontent


