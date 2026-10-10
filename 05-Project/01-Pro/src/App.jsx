import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {

    const users = [
        {
            img : "https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro : "",
            tag : "Satisfied"

        }
        ,{
            img : "https://plus.unsplash.com/premium_photo-1663047305318-c6debe9f633c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro : "",
            tag : "Underserved"
        }
        ,{
            img : "https://plus.unsplash.com/premium_photo-1683121489634-5d3f7892a6fe?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro : "",
            tag : "Underbanked"
        },
        {
            img : "https://plus.unsplash.com/premium_photo-1661583687357-f047d7f7b399?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            intro : "",
            tag : "Underbanked"
        }
    ]

    return (
        <div>
            <Section1 users={users}/>
            <Section2 />
        </div>
    )
}

export default App