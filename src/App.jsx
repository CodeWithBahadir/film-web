import { useRef, useState } from "react";
import { movies } from "./data";


function Navbar({ onLoginOpen }) {
  const [openWatchlist, setOpenWatchlist] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">
        
        <div className="text-2xl font-bold tracking-[0.3em]">
          LOGO
        </div>

       
        <nav className="hidden md:flex items-center gap-8 text-sm -translate-x-[300px] border border-white/30 backdrop-blur-sm rounded-xl px-4 py-2 bg-transparent relative">
          <button className="hover:text-purple-300">Menu 1</button>
          <button className="hover:text-purple-300">Menu 2</button>

          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-purple-300 cursor-pointer">
              AZ <span>▼</span>
            </button>

            <div className="absolute top-full left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col 
              bg-black/40 backdrop-blur-md border border-white/20 
              rounded-md py-2 w-20 text-center">
              <button className="px-2 py-1 hover:bg-white/10 cursor-pointer">EN</button>
              <button className="px-2 py-1 hover:bg-white/10 cursor-pointer">TR</button>
            </div>
          </div>
        </nav>

   
        <div className="flex items-center gap-3">

         
          <div className="relative">
            <button
              onClick={() => setOpenWatchlist(!openWatchlist)}
              className="
                px-4 py-2 rounded-full text-xs md:text-sm font-medium
                bg-white/10 border border-red-500/40 backdrop-blur-md
                text-gray-200 transition-all duration-300
                hover:bg-white/20 hover:border-red-500/70
                hover:shadow-[0_0_12px_rgba(255,0,0,0.4)]
                hover:scale-105 hover:text-white
              "
            >
              Watchlist
            </button>

            {openWatchlist && (
              <div
                className="
                  absolute left-1/2 -translate-x-1/2 mt-2
                  w-28 bg-neutral-900 border border-white/10 rounded-xl
                  p-3 text-center text-gray-400 text-sm
                  shadow-xl shadow-black/50
                "
              >
                Empty
              </div>
            )}
          </div>

          
          <button
            onClick={onLoginOpen}
            className="
              px-4 py-2 rounded-full text-xs md:text-sm font-medium
              bg-white/10 border border-red-500/40 backdrop-blur-md
              text-gray-200 transition-all duration-300
              hover:bg-white/20 hover:border-red-500/70
              hover:shadow-[0_0_12px_rgba(255,0,0,0.4)]
              hover:scale-105 hover:text-white
            "
          >
            Sign In
          </button>

        </div>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="relative w-full h-[220px] sm:h-[250px] md:h-[280px] lg:h-[220px] overflow-hidden">
      <img
        src="https://people.com/thmb/lWxtDHzg2kzw36fyOyALdEFgIYQ=/2048x0/filters:no_upscale():max_bytes(150000):strip_icc()/movies2-eb998e3268a44ddcac1d640c13b56fb8.png"
        className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-neutral-900" />

    
    </section>
  );
}

function MovieCard({ movie }) {
  return (
    <div
      className="group relative min-w-[260px] md:min-w-[300px] rounded-2xl overflow-hidden 
      bg-neutral-900 border border-white/10 cursor-pointer
      transition-all duration-500 hover:-translate-y-3
      hover:shadow-2xl hover:shadow-black/70"
    >

      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 
      bg-gradient-to-br from-white/20 to-transparent 
      transition-opacity duration-500 pointer-events-none"></div>

      <div className="overflow-hidden relative">
        <img
          src={movie.img}
          alt={movie.title}
          className="w-full h-32 md:h-40 object-cover 
          transition-all duration-[700ms] ease-out
          group-hover:scale-110 group-hover:brightness-110 group-hover:blur-[1px]"
        />
      </div>

      <div className="p-3">
        <p className="text-sm font-semibold text-gray-300 
        transition-all duration-300 group-hover:text-white group-hover:tracking-wide">
          {movie.title}
        </p>
      </div>
    </div>
  );
}




function MovieRow({ title }) {
  const rowRef = useRef(null);

  const scrollAmount = 300;

  
  const extendedMovies = Array(50).fill(movies).flat();

  const scrollRight = () => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  const scrollLeft = () => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
      <h2 className="text-sm md:text-base font-semibold mb-3">{title}</h2>

      <div className="relative">
        
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10
          w-10 h-10 rounded-full bg-black/60 text-white hidden md:flex items-center justify-center"
        >
          ‹
        </button>

        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-4 no-scrollbar"
        >
          {extendedMovies.map((movie, i) => (
            <MovieCard key={i} movie={movie} />
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10
          w-10 h-10 rounded-full bg-black/60 text-white hidden md:flex items-center justify-center"
        >
          ›
        </button>
      </div>
    </section>
  );
}



function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="relative min-h-screen bg-neutral-900 text-white pb-12">
      <Navbar onLoginOpen={() => setShowLogin(true)} />
      <Hero />

      <MovieRow title="Popular" />
      <MovieRow title="Continue Watching" />
      <MovieRow title="Trending Now" />

      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} />
      )}
    </div>
  );
}
function LoginModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm">

      <div onClick={onClose} className="absolute inset-0"></div>

      <div
        className="
          relative mt-24 w-[90%] max-w-md p-8 rounded-3xl 
          bg-neutral-800/80 backdrop-blur-xl shadow-2xl border border-white/10
          text-center animate-slideDown
        "
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl text-gray-300 hover:text-white"
        >
          ×
        </button>

        <h2 className="text-3xl font-bold mb-3">Sign In</h2>
        <p className="text-gray-300 mb-6">Welcome back!</p>

        <div className="text-left mb-4">
          <label>Email</label>
          <input
            type="email"
            className="w-full p-2 mt-1 bg-black/30 border border-gray-600 rounded-xl focus:outline-none"
          />
        </div>

        <div className="text-left mb-2">
          <label>Password</label>
          <input
            type="password"
            className="w-full p-2 mt-1 bg-black/30 border border-gray-600 rounded-xl focus:outline-none"
          />
        </div>

        <button className="text-sm text-gray-400 hover:text-gray-300 mb-4 cursor-default">
          Forgot Password?
        </button>

        <div className="flex items-center justify-between gap-3">
          <button className="w-full py-2 rounded-xl bg-gradient-to-r from-gray-500 to-gray-600 hover:opacity-90">
            Sign In
          </button>

          <button className="w-full py-2 rounded-xl bg-neutral-700 text-gray-300 cursor-default">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
