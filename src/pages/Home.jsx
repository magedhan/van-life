
import { Link } from 'react-router-dom'
import heroImage from '../assets/image 53.png'

export default function Intro() {
    return (
        <div className="container container-sm">
            <main>
                {/* Hero Section */}
                <div className="flex flex-row items-center text-center gap-5xl container-height-sm">
                    <h1 className="font-bold text-2xl text-primary" style={{ marginLeft: "26px" }}>#VANLIFE</h1>
                    <nav className="nav-links mt-0 mb-md">
                        <Link to="/about" className="nav-link">About</Link>
                        <Link to="/vans" className="nav-link">Vans</Link>
                    </nav>
                </div>
                
                {/* Main section */}
                <div className="img-backrgound" style={{ height: "380px", backgroundImage: `url(${heroImage})` }}>
                    <h2 className="container container-xsm text-3xl text-white font-bold" style={{ margin: "0 auto 20px auto", paddingTop: "60px" }}>
                        You got the travel plans, we got the travel vans.
                    </h2>
                    <p className="container container-xsm text-white text-sm mb-4xl">
                        Add adventure to your life by joining the #vanlife movement. <br />
                        Rent the perfect van to make your perfect road trip.
                    </p>
                    <Link to="/Vans"
                        className="text-center container container-xsm text-white text-sm mb-4xl block" style={{ height: "50px", width: "500px", borderRadius: "5px", backgroundColor: "#FF8C38", margin: "0 auto 64px auto", paddingTop: "12px"}}>
                        Find your van
                    </Link>
                </div>
            </main>
 
            <footer className="flex items-center justify-center text-center" style={{backgroundColor: "#252525", height: "80px"}}>
                <p className="text-sm text-muted">&copy; 2022 #VANLIFE</p>
            </footer>

        </div>
    )
}


