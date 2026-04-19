import { FaLinkedinIn, FaGithub, FaTwitter } from "react-icons/fa";

function Team() {
  const teamCards = [
    {
      id: 1,
      img: "/Images/Banner/villaimg.jpg",
      name: "Sai Surya D",
      title: "CEO & Founder",
      desc: "Visionary leader with 15+ years in tech industry, driving innovation and strategic growth.",
      tech: ["Leadership", "Strategy", "Innovation"],
      linkedin: "#",
      github: "#",
    },
    {
      id: 2,
      img: "/Images/Banner/villaimg.jpg",
      name: "Durga Prasad D",
      title: "CTO",
      desc: "Technical architect and full-stack developer passionate about scalable solutions and emerging technologies.",
      tech: ["Full-Stack", "Cloud", "Architecture"],
      linkedin: "#",
      github: "#",
    },
    {
      id: 3,
      img: "/Images/Banner/villaimg.jpg",
      name: "Swetha P",
      title: "Design Lead",
      desc: "Creative designer focused on user-centered design and creating beautiful, functional experiences.",
      tech: ["UI/UX", "Design Systems", "Prototyping"],
      linkedin: "#",
      twitter: "#",
    },
    {
      id: 4,
      img: "/Images/Banner/villaimg.jpg",
      name: "Kavya sree",
      title: "QA Lead",
      desc: "Creative designer focused on user-centered design and creating beautiful, functional experiences.",
      tech: ["UI/UX", "Design Systems", "Prototyping"],
      linkedin: "#",
      twitter: "#",
    },
    {
      id: 5,
      img: "/Images/Banner/villaimg.jpg",
      name: "Akhileswar P",
      title: "Marketing Lead",
      desc: "Expert developer specializing in modern web technologies and mobile application development.",
      tech: ["React", "Node.js", "Mobile Dev"],
      linkedin: "#",
      github: "#",
    },
    {
      id: 6,
      img: "/Images/Banner/villaimg.jpg",
      name: "Anjali K",
      title: "Team Lead",
      desc: "Expert developer specializing in modern web technologies and mobile application development.",
      tech: ["React", "Node.js", "Mobile Dev"],
      linkedin: "#",
      github: "#",
    },
    {
      id: 7,
      img: "/Images/Banner/villaimg.jpg",
      name: "Manikanta P",
      title: "Junior Developer",
      desc: "Expert developer specializing in modern web technologies and mobile application development.",
      tech: ["React", "Node.js", "Mobile Dev"],
      linkedin: "#",
      github: "#",
    },
    {
      id: 8,
      img: "/Images/Banner/villaimg.jpg",
      name: "Raju S",
      title: "Junior Developer",
      desc: "Expert developer specializing in modern web technologies and mobile application development.",
      tech: ["React", "Node.js", "Mobile Dev"],
      linkedin: "#",
      github: "#",
    },
  ];

  return (
    <section className="bg-[#F8FAFC] py-20 px-6">
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F3D5E]">
          Meet Our Team
        </h1>
        <p className="text-gray-500 text-lg">
          Our diverse team of experts brings together years of experience,
          creativity, and passion to deliver exceptional results.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamCards.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition"
          >
            {/* Image */}
            <div className="flex justify-center">
              <img
                src={item.img}
                alt={item.name}
                className="w-32 h-32 rounded-full object-cover"
              />
            </div>

            {/* Name */}
            <h2 className="mt-4 text-lg font-semibold text-[#0F3D5E]">
              {item.name}
            </h2>

            {/* Role */}
            <p className="text-sm text-[#F97316] font-medium">
              {item.title}
            </p>

            {/* Description */}
            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              {item.desc}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {item.tech.map((tech, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-sm px-3 text-[#0F3D5E] py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex justify-center gap-4 mt-5">
              {item.linkedin && (
                <a
                  href={item.linkedin}
                  className="bg-blue-100 p-2 rounded-full text-blue-600 hover:bg-blue-200"
                >
                  <FaLinkedinIn size={14} />
                </a>
              )}

              {item.github && (
                <a
                  href={item.github}
                  className="bg-gray-100 p-2 rounded-full text-gray-700 hover:bg-gray-200"
                >
                  <FaGithub size={14} />
                </a>
              )}

              {item.twitter && (
                <a
                  href={item.twitter}
                  className="bg-blue-100 p-2 rounded-full text-blue-500 hover:bg-blue-200"
                >
                  <FaTwitter size={14} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;