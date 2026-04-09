import Rating from './Rating'

const Hero = () => {
  return (
    <section 
      className="relative min-h-[70vh] mt-28 sm:mt-41 bg-[#3f342f]"
    >
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-transparent" />
      
      <div className="relative z-10 mx-auto max-padd-container sm:px-16 px-7 pr-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 py-12">
          <div className="flex-1">         
            <div>
              <h3 className="text-gray-200 text-xl font-semibold mb-4">Fresh Bites for Every Mood</h3>    
              <h2 className="text-4xl lg:text-5xl font-black mb-4 leading-tight">
                <span className="text-orange-400 uppercase">Get More</span>
                <span className="text-yellow-400 uppercase"> For Less-25% OFF!</span>
              </h2>
              <h1 className="text-5xl lg:text-6xl font-black text-white mb-8">
                on Dal & Rice
              </h1>
              <div className="flex pb-10 items-center">
                <h3 className="text-2xl text-gray-200 mr-2 sm:mr-4 mt-1">Starting From</h3>
                <span className="bg-white text-3xl font-extrabold p-3 rounded-lg shadow-lg">
                  <span>$</span>40.
                  <span className="text-2xl">99</span>
                </span>
              </div>
              <button className="btn-solid rounded px-12 py-4 text-xl font-bold shadow-2xl hover:shadow-orange-500/50 transition-all duration-300">
                Shop Now
              </button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <Rating />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
