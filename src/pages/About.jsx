
import { Link } from 'react-router-dom'
import heroImage from '../assets/image 54.png'

export default function Intro() {
    return (
        <div className="container container-sm">
            <main>
                {/* Hero Section */}
                <div className="flex flex-row items-center text-center gap-5xl container-height-sm" >
                    <h1 className="font-bold text-2xl text-primary" style={{ marginLeft: "26px" }}>#VANLIFE</h1>
                    <nav className="nav-links mt-0 mb-md">
                        <Link to="/about" className="nav-link">About</Link>
                        <Link to="/vans" className="nav-link">Vans</Link>
                    </nav>
                </div>
                
                {/* Main section */}
                <div className="img-backrgound" style={{ height: "230px", backgroundImage: `url(${heroImage})` }}>
                </div>

                <div style={{height: "580px"}}>
                    <h2 className="container container-sm text-3xl text-primary font-bold" style={{ margin: "0 auto 20px auto", paddingTop: "40px" }}>
                        Don't squeeze in a sedan when you could relax in a van.
                    </h2>
                    <p className="container container-sm text-primary text-base mb-4xl">
                        Our mission is to enliven your road trip with the perfect travel van
                        rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
                        (Hitch costs extra 😉)<br /><br />
                        Our team is full of vanlife enthusiats who know firsthand the magic of touring the world on 4 wheels.
                    </p>
                    <div className="card card-body container-sm font-bold text-2xl block" style={{ height: "200px", backgroundColor: "#FFCC8D", borderRadius: "0" }}>
                        <p className="text-primary">
                            Your destination is waiting.<br />
                            Your van is ready.
                        </p>
                        <Link to="/vans"
                            className="btn" style={{ height: "50px", width: "170px", borderRadius: "10px", color: "white", backgroundColor: "#161616", margin: "0 auto 64px auto" }}>
                            Explore your vans
                        </Link>
                    </div>
                </div>
            </main>

            <footer className="flex items-center justify-center text-center" style={{ backgroundColor: "#252525", height: "80px" }}>
                <p className="text-sm text-muted">&copy; 2022 #VANLIFE</p>
            </footer>
        </div>
    )
}

