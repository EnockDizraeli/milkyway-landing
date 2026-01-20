import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import "./App.css"
import GamesSection from "./components/GameSection"
import MobileArcade from "./components/MobileArcade"
import NewFeatures from "./components/NewFeatures"
import BecomeDistributor from "./components/BecomeDistributor"
import CallToAction from "./components/CallToAction"
import SiteFooter from "./components/SiteFooter"

export default function App() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white">
      <Header />
      <HeroSection />
      <GamesSection/>
      <MobileArcade/>
      <NewFeatures/>
      <BecomeDistributor/>
      <CallToAction/>
      <SiteFooter/>
    </div> 
  )
}
