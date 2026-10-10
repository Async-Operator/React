import Leftcontent from "./Leftcontent"
import Rightcontent from "./Rightcontent"

const Page1content = (props) => {
    return (
        <div className=" p-1 ml-10 flex justify-between h-[80vh] gap-10"  >
            <Leftcontent/>
            <Rightcontent users={props.users}/>
        </div>
    )
}

export default Page1content