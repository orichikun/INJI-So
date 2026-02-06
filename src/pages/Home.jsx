
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AboutNav from '../components/AboutNav'
import FilmNav from '../components/FilmNav'
import Footer from '../components/Footer'
import ArtWork from '../components/ArtWork'
import NewsWriting from '../components/NewsWriting'

const Home = () => {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Gradients/Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-linear-to-br from-[#F9DE91] via-[#E6ACD4] to-[#7DEBCE] blur-[250px] opacity-60 pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-linear-to-bl from-[#899AF4] via-[#2A91FA] to-[#E6ACD4] blur-[180px] opacity-60 pointer-events-none"></div>
      
      

      <Navbar />
      <Hero />
      <AboutNav />
      <FilmNav />
      <ArtWork />
      <NewsWriting/>
      <Footer />
    </div>
  )
}

export default Home