import  {RiUserLine}  from "@remixicon/react"

const Card = (props) => {
    return (
        <div id="card">
                <img
                    src={props.img}
                    alt="Profile"
                />

                <div id="Desc">
                    <div className="profile-info">
                        <h1>{props.name}</h1>
                        <p>{props.profession}</p>
                    </div>

                    <div className="profile-bottom">
                        <div className="followers">
                            <RiUserLine size={17} />
                            <span>{props.followers}</span>
                        </div>

                        <button>
                            Follow <span>+</span>
                        </button>
                    </div>
                </div>
        </div>
    )
}

export default Card