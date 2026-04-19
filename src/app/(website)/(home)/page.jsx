import Banner from "../components/Banner"
import Clients from "../components/Clients"
import Portfolio from "../components/Portfolio"
import Process from "../components/Process"
import Services from "../components/Services"
import Team from "../components/Team"

const Home = () => {
    return(
        <div>
            <Banner/>
            <Services/>
            <Process/>
            <Portfolio/>
            <Team/>
            <Clients/>
        </div>
    )
}

export default Home