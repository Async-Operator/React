
const Card = (props) => {
    
  return (
    <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D" alt="" />
        <h1>{props.user}</h1> 
        <h3>{props.role}</h3>
        <p>I am Professional {props.role} , work in {props.company} . </p>
      </div>
  )
}

export default Card