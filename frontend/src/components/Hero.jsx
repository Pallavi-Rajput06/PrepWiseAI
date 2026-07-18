const Hero = () => {
	return (
	  <section className="relative overflow-hidden">
		
		{/* Glow Effect */}
		<div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/20 blur-3xl rounded-full"></div>
  
		<div className="relative z-10 max-w-6xl mx-auto px-6 py-28 text-center">
		  
		  {/* Badge */}
		  <div className="inline-block border border-white/10 bg-white/5 backdrop-blur-md rounded-full px-5 py-2 text-sm text-gray-300 mb-8">
			🚀 AI Powered Resume & Interview Preparation
		  </div>
  
		  {/* Heading */}
		  <h1 className="text-5xl md:text-7xl font-bold leading-tight">
			
			Crack Your Next
			
			<span className="block bg-gradient-to-r from-orange-400 to-violet-500 bg-clip-text text-transparent">
			  Tech Interview
			</span>
  
			With AI
		  </h1>
  
		  {/* Subtitle */}
		  <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
			Analyze your resume, practice mock interviews, and get
			AI-powered feedback to improve your placement preparation.
		  </p>
  
		  {/* Buttons */}
		  <div className="mt-10 flex items-center justify-center gap-5 flex-wrap">
			
			<button className="bg-orange-700 hover:bg-orange-600 transition duration-300 px-8 py-4 rounded-full font-semibold shadow-lg shadow-orange-500/30">
			  Start Interview
			</button>
  
			<button className="border border-white/10 bg-white/5 hover:bg-white/10 transition duration-300 px-8 py-4 rounded-full font-semibold backdrop-blur-lg">
			  Analyze Resume
			</button>
		  </div>
		</div>
	  </section>
	);
  };
  
  export default Hero;