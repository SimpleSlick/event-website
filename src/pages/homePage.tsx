import Hero from "../components/hero";

export default function HomePage(){
  return(
    <div className="min-h-screen">
      <main>
        <div id="home">
          <Hero />
        </div>
      </main>
    </div>
  )
}