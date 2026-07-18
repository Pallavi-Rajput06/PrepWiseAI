const features = [
	{
	  title: "AI Resume Analyzer",
	  description:
		"Analyze your resume with AI and get ATS score, missing skills, and improvement suggestions.",
	},
  
	{
	  title: "Mock Interviews",
	  description:
		"Practice domain-based interview questions generated dynamically using AI.",
	},
  
	{
	  title: "Answer Evaluation",
	  description:
		"Get instant feedback on technical accuracy, confidence, and communication.",
	},
  ];
  
  const Features = () => {
	return (
	  <section className="max-w-7xl mx-auto px-6 py-24">
		
		<div className="text-center mb-16">
		  
		  <h2 className="text-4xl md:text-5xl font-bold">
			Powerful AI Features
		  </h2>
  
		  <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
			Everything you need to prepare smarter for placements and technical interviews.
		  </p>
		</div>
  
		<div className="grid md:grid-cols-3 gap-8">
		  
		  {features.map((feature, index) => (
			
			<div
			  key={index}
			  className="relative border border-white/10 bg-white/5 backdrop-blur-xl rounded-3xl p-8 hover:border-orange-500/40 transition duration-500 group overflow-hidden"
			>
			  
			  {/* Glow */}
			  <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
  
			  <div className="relative z-10">
				
				<div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center text-2xl mb-6">
				  ✨
				</div>
  
				<h3 className="text-2xl font-semibold mb-4">
				  {feature.title}
				</h3>
  
				<p className="text-gray-400 leading-relaxed">
				  {feature.description}
				</p>
			  </div>
			</div>
		  ))}
		</div>
	  </section>
	);
  };
  
  export default Features;