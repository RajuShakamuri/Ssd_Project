function Services() {
  const cardItems = [
    {
      id: 1,
      icon: "/Images/Services/Web.png",
      title: "Web Development",
      desc: "Custom web applications built with modern technologies like React, Next.js, and TypeScript.",
    },
    {
      id: 2,
      icon: "/Images/Services/Web.png",
      title: "Mobile Apps",
      desc: "Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.",
    },
    {
      id: 3,
      icon: "/Images/Services/Web.png",
      title: "Cloud Solutions",
      desc: "Scalable cloud infrastructure and DevOps solutions to ensure your applications run smoothly at any scale.",
    },
    {
      id: 4,
      icon: "/Images/Services/Web.png",
      title: "UI/UX Design",
      desc: "Beautiful, intuitive user interfaces and experiences that delight users and drive engagement.",
    },
    {
      id: 5,
      icon: "/Images/Services/Web.png",
      title: "Data Analytics",
      desc: "Transform your data into actionable insights with our advanced analytics and business intelligence solutions.",
    },
    {
      id: 6,
      icon: "/Images/Services/Web.png",
      title: "Cybersecurity",
      desc: "Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.",
    },
  ];

  return (
    <section className="bg-[#F9FAF7] py-20 px-6">
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F3D5E]">
          Our Services
        </h1>
        <p className="text-gray-500 text-lg">
          We offer comprehensive digital solutions to help your business thrive
          in the modern marketplace. From concept to deployment, we're your
          trusted technology partner.
        </p>
      </div>

      {/* Cards */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto group">
        {cardItems.map((item) => (
          <li
            key={item.id}
            className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition duration-300"
          >
            <img
              src={item.icon}
              alt={item.title}
              className="w-18 h-15 mb-4 group-hover:scale-105"
            />

            <h2 className="-[text-xl font-semibold mb-2 text-[#014270]">{item.title}</h2>

            <p className="text-gray-500 text-sm leading-relaxed">
              {item.desc}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Services;