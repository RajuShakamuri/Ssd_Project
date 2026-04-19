function Process() {
  const steps = [
    {
      id: 1,
      title: "Discovery",
      desc: "Understanding your business goals and requirements",
      bg: "bg-blue-100",
      text: "text-blue-600",
    },
    {
      id: 2,
      title: "Planning",
      desc: "Creating detailed project roadmaps and technical specifications",
      bg: "bg-green-100",
      text: "text-green-600",
    },
    {
      id: 3,
      title: "Development",
      desc: "Building your solution with regular updates and feedback",
      bg: "bg-purple-100",
      text: "text-purple-600",
    },
    {
      id: 4,
      title: "Launch",
      desc: "Deploying and supporting your solution for long-term success",
      bg: "bg-orange-100",
      text: "text-orange-500",
    },
  ];

  return (
    <section className="bg-[#F9FAF7] py-20 px-6">
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F3D5E]">
          Our Process
        </h1>
        <p className="text-gray-500 text-lg">
          A proven methodology that ensures project success from start to finish
        </p>
      </div>

      {/* Steps */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {steps.map((step) => (
          <div key={step.id} className="flex flex-col items-center space-y-4">
            {/* Circle */}
            <div
              className={`w-20 h-20 flex items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 ${step.bg}`}
            >
              <span className={`text-xl font-semibold  ${step.text}`}>
                {step.id}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold text-black">
              {step.title}
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-sm max-w-xs">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Process;