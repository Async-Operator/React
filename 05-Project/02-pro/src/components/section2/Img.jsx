import Footer from "./Footer"

const Img = () => {
  return (
    <div>
        <div className=" mt-10 flex flex-col justify-center items-center gap-10 overflow-hidden">
            <h1>One platform for your whole carrer </h1>
            <div className=" logo-linear-motion flex gap-10 text-4xl bg-red-600 p-5">
                <i className="fi fi-brands-instagram flex gap-1 items-center">Instagram</i>
                <i className="fi fi-brands-facebook flex gap-1 items-center ">Facebok</i>
                <i className="fi fi-brands-google flex gap-1 items-center">Google</i>
                <i className="fi fi-brands-meta flex gap-1 items-center">Meta</i>
                <i className="fi fi-brands-microsoft ebook flex gap-1 items-center">Microsoft</i>
                <i className="fi fi-brands-figma flex gap-1 items-center">Figma</i>

                <i className="fi fi-brands-apple flex gap-1 items-center">Apple</i>
                <i className="fi fi-brands-amazon flex gap-1 items-center">Amazon</i>
                <i className="fi fi-brands-spotify flex gap-1 items-center">Spotify</i>
                <i className="fi fi-brands-netflix flex gap-1 items-center">Netflix</i>
                <i className="fi fi-brands-youtube flex gap-1 items-center">YouTube</i>
                <i className="fi fi-brands-linkedin flex gap-1 items-center">LinkedIn</i>
                <i className="fi fi-brands-slack flex gap-1 items-center">Slack</i>

            </div>
        </div>

        <Footer/>

    </div>
  )
}

export default Img