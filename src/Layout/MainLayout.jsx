import { useLocation } from "react-router-dom"
// import { Carosuel } from "../components/Carosuel"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { AppRouter } from "../Routing/AppRouter"

export const MainLayout = ()=>{

    let location = useLocation()
    let hideLayout = ['/']

    let showLayout = hideLayout.includes(location.pathname.toLowerCase())

    return(
        <>
            <div className="container-fluid">
               {!showLayout &&  <Header />}
              {/* {!showLayout &&   <Carosuel />} */}
                <AppRouter />
              {!showLayout &&   <Footer />}
            </div>
        </>
    )
}