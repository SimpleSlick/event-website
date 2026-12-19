import Hero from "../components/hero";
import ShowcaseCards from "../components/ShowcaseCards";

export default function HomePage(){
  return(
    <div className="min-h-screen" style={{overflowX: "clip"}}>
      <main>
        <div id="home">
          <Hero />
          <ShowcaseCards />
        </div>
      </main>
    </div>
  )
}