import Card from "./components/Card";

const App = () => {

const ProfData = [
    {
        username: "Samuel Shon",
        followers: "50k",
        Profession: "Meta AI Lead Engineer",
        img: "https://images.unsplash.com/photo-1761202619632-8957df6fd58f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c21hcnQlMjB1c2VyJTIwcHJvZmlsZSUyMHBob3RvfGVufDB8fDB8fHww"
    },
    {
        username: "Erik Finnmen",
        followers: "100k",
        Profession: "Data Scientist",
        img: "https://images.unsplash.com/photo-1713160624556-0ba2b55de518?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c21hcnQlMjB1c2VyJTIwcHJvZmlsZSUyMHBob3RvfGVufDB8fDB8fHww"
    },
    {
        username: "Alex Morgan",
        followers: "75k",
        Profession: "Machine Learning Engineer",
        img: "https://images.unsplash.com/photo-1663575127021-6c01d8bba42c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNtYXJ0JTIwdXNlciUyMHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        username: "David Wilson",
        followers: "120k",
        Profession: "Software Engineer",
        img: "https://images.unsplash.com/photo-1772483169130-a85ff40f60e3?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNtYXJ0JTIwdXNlciUyMHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        username: "Ryan Cooper",
        followers: "65k",
        Profession: "AI Researcher",
        img: "https://images.unsplash.com/photo-1674613453119-8c49d23f6681?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNtYXJ0JTIwdXNlciUyMHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        username: "Daniel Carter",
        followers: "90k",
        Profession: "Cloud Architect",
        img: "https://images.unsplash.com/photo-1660325207876-4cfb54157e97?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHNtYXJ0JTIwdXNlciUyMHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        username: "Michael Brown",
        followers: "150k",
        Profession: "Full Stack Developer",
        img: "https://images.unsplash.com/photo-1718364290105-5352bc7d498c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjI1fHxzbWFydCUyMHVzZXIlMjBwcm9maWxlJTIwcGhvdG98ZW58MHx8MHx8fDA%3D"
    },
    {
        username: "James Anderson",
        followers: "80k",
        Profession: "Product Designer",
        img: "https://images.unsplash.com/photo-1606934555132-f58ad8639c11?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fHNtYXJ0JTIwdXNlciUyMHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        username: "William Parker",
        followers: "110k",
        Profession: "Cybersecurity Engineer",
        img: "https://images.unsplash.com/photo-1748416100946-3703ba688db8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fHNtYXJ0JTIwdXNlciUyMHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        username: "Oliver Smith",
        followers: "95k",
        Profession: "DevOps Engineer",
        img: "https://images.unsplash.com/photo-1561820009-8bef03ebf8e5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHNtYXJ0JTIwdXNlciUyMHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
    }
];

    return (
        <div id="parent">
            {ProfData.map(function(user){
                return <Card name = {user.username} followers = {user.followers} profession = {user.Profession} img = {user.img}/>
            })}
        </div>
    );
};

export default App;