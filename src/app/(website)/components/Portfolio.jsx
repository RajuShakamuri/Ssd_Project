function Portfolio() {
  const cardItems = [
    {
      id: 1,
      img: "/Images/Banner/villaimg.jpg",
      status: "Web Development",
      title: "E-Commerce Platform",
      desc: "A modern e-commerce solution with advanced product filtering, payment integration, and real-time inventory management.",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
      code_btn: "#",
      live_demo: "#",
    },
    {
      id: 2,
      img: "/Images/Banner/villaimg.jpg",
      status: "Data Analytics",
      title: "Financial Dashboard",
      desc: "Comprehensive analytics dashboard for financial institutions with real-time data visualization and reporting capabilities.",
      tech: ["Vue.js", "D3.js", "Python", "MongoDB"],
      code_btn: "#",
      live_demo: "#",
    },
    
  ];

  return (
    <section className="bg-[#F9FAF7] py-20 px-6">
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F3D5E]">
          Our Portfolio
        </h1>
        <p className="text-gray-500 text-lg">
          Discover some of our most impactful projects that showcase our expertise.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {cardItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            {/* Image + Badge */}
            <div className="relative">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-60 object-cover transition-transform duration-500 hover:scale-105"
              />

              <span className="absolute top-4 left-4 bg-[#014270]  px-3 py-1 text-sm font-bold rounded-full shadow">
                {item.status}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <h2 className="text-xl text-c font-semibold text-[#014270]">{item.title}</h2>

              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2">
                {item.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-[#F97316] text-sm px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-2">
                <a
                  href={item.code_btn}
                  className="border px-4 py-2 rounded-lg text-sm bg-[#014270]"
                >
                  Code
                </a>

                <a
                  href={item.live_demo}
                  className="bg-[#014270] text-white px-4 py-2 rounded-lg text-sm "
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;